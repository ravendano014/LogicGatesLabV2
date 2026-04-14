import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import CircuitCanvas from './components/CircuitCanvas';
import TruthTableModal from './components/TruthTableModal';
import { Shape, Connector, ShapeType, CircuitData } from './types';
import { generateRandomCircuit } from './services/aiService';
import { EXAMPLES } from './examples';
import { createShape } from './lib/circuitUtils';
import { Cpu } from 'lucide-react';

export default function App() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const [selectedShape, setSelectedShape] = useState<Shape | null>(null);
  const [selectedConnector, setSelectedConnector] = useState<Connector | null>(null);
  const [fileName, setFileName] = useState('Untitled Circuit');
  const [zoom, setZoom] = useState(100);
  const [clipboard, setClipboard] = useState<Shape | null>(null);
  const [isTruthTableOpen, setIsTruthTableOpen] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [truthTableData, setTruthTableData] = useState({ inputs: [], outputs: [], rows: [] });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [wireStyle, setWireStyle] = useState<'curved' | 'orthogonal' | 'schematic'>('schematic');
  const [gridStyle, setGridStyle] = useState<'dots' | 'lines' | 'none'>('dots');
  const [gridColor, setGridColor] = useState('#2a2b3d'); // Default to dk-darker-bg
  const [highlightedPin, setHighlightedPin] = useState<{ shapeId: string, type: 'input' | 'output', index: number } | null>(null);

  const bcdToSegments = (bcd: string) => {
    switch (bcd) {
      case "0000": return [1, 1, 1, 1, 1, 1, 0]; // 0
      case "0001": return [0, 1, 1, 0, 0, 0, 0]; // 1
      case "0010": return [1, 1, 0, 1, 1, 0, 1]; // 2
      case "0011": return [1, 1, 1, 1, 0, 0, 1]; // 3
      case "0100": return [0, 1, 1, 0, 0, 1, 1]; // 4
      case "0101": return [1, 0, 1, 1, 0, 1, 1]; // 5
      case "0110": return [1, 0, 1, 1, 1, 1, 1]; // 6
      case "0111": return [1, 1, 1, 0, 0, 0, 0]; // 7
      case "1000": return [1, 1, 1, 1, 1, 1, 1]; // 8
      case "1001": return [1, 1, 1, 1, 0, 1, 1]; // 9
      case "1010": return [1, 1, 1, 0, 1, 1, 1]; // A
      case "1011": return [0, 0, 1, 1, 1, 1, 1]; // b
      case "1100": return [1, 0, 0, 1, 1, 1, 0]; // C
      case "1101": return [0, 1, 1, 1, 1, 0, 1]; // d
      case "1110": return [1, 0, 0, 1, 1, 1, 1]; // E
      case "1111": return [1, 0, 0, 0, 1, 1, 1]; // F
      default: return [0, 0, 0, 0, 0, 0, 0];
    }
  };

  // Simulation Logic
  const evaluateCircuit = useCallback((currentShapes: Shape[]) => {
    const updatedShapes = currentShapes.map(s => ({ 
      ...s, 
      inputs: (s.inputs || []).map(i => ({ ...i })), 
      outputs: (s.outputs || []).map(o => ({ ...o })),
      prevInputs: (s.inputs || []).map(i => i.value),
      history: s.history ? [...s.history] : undefined
    }));
    
    // Simple propagation logic - iterate multiple times to handle feedback loops
    for (let iter = 0; iter < 5; iter++) {
      updatedShapes.forEach(shape => {
        // Handle Clock inside evaluateCircuit for synchronization
        if (shape.type === 'Clock' || shape.type === 'Clock_ms' || shape.type === 'Clock_Hz_Adj' || shape.type === 'Clock_ms_Adj' || shape.type === 'GatedClock') {
          const freq = shape.frequency || 1;
          const periodMs = 1000 / freq;
          const now = Date.now();
          let newValue = Math.floor(now / (periodMs / 2)) % 2 === 0 ? 1 : 0;
          
          if (shape.type === 'GatedClock') {
            const enableInput = shape.inputs[0]?.value || 0;
            if (!enableInput) newValue = 0;
          }
          
          shape.color = newValue === 1 ? 'green' : 'red';
          if (shape.outputs[0]) shape.outputs[0].value = newValue;
        }

        const incomingConnectors = connectors.filter(c => c.endShapeId === shape.id);
        
        // Update inputs based on connected outputs
        incomingConnectors.forEach(conn => {
          const sourceShape = updatedShapes.find(s => s.id === conn.startShapeId);
          if (sourceShape && sourceShape.outputs[conn.startOutputIndex] && shape.inputs[conn.endInputIndex]) {
            const sourceValue = sourceShape.outputs[conn.startOutputIndex].value;
            shape.inputs[conn.endInputIndex].value = sourceValue;
          }
        });

        // Compute logic
        const inputValues = (shape.inputs || []).map(i => typeof i.value === 'number' ? i.value : (i.value === '1' ? 1 : 0));
        const prevInputValues = shape.prevInputs?.map(v => typeof v === 'number' ? v : (v === '1' ? 1 : 0)) || inputValues;
        
        switch (shape.type) {
          case 'AND':
          case 'AND3':
          case 'AND4':
          case 'AND5':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues.every(v => v) ? 1 : 0;
            break;
          case 'OR':
          case 'OR3':
          case 'OR4':
          case 'OR5':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues.some(v => v) ? 1 : 0;
            break;
          case 'NOT':
            if (shape.outputs[0]) shape.outputs[0].value = !inputValues[0] ? 1 : 0;
            break;
          case 'NAND':
          case 'NAND3':
          case 'NAND4':
            if (shape.outputs[0]) shape.outputs[0].value = !inputValues.every(v => v) ? 1 : 0;
            break;
          case 'NOR':
          case 'NOR3':
          case 'NOR4':
            if (shape.outputs[0]) shape.outputs[0].value = !inputValues.some(v => v) ? 1 : 0;
            break;
          case 'XOR':
          case 'XOR3':
          case 'XOR4':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues.filter(v => v).length % 2 !== 0 ? 1 : 0;
            break;
          case 'XNOR':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues.filter(v => v).length % 2 === 0 ? 1 : 0;
            break;
          case 'Buffer':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'ThreeState':
            if (shape.outputs[0]) {
              const A = inputValues[0];
              const E = inputValues[1];
              shape.outputs[0].value = E ? (A ? 1 : 0) : 0; // If E is 1, Y=A. If E is 0, Y=0 (simulator limitation)
            }
            break;
          case 'SR_Flip_Flop': {
            const S = inputValues[0];
            const R = inputValues[1];
            let Q = shape.state !== undefined ? shape.state : 0;
            
            if (S && !R) Q = 1;
            else if (!S && R) Q = 0;
            else if (S && R) Q = 1; // Invalid state, usually both high in SR latch
            
            shape.state = Q;
            if (shape.outputs[0]) shape.outputs[0].value = Q;
            if (shape.outputs[1]) shape.outputs[1].value = Q === 1 ? 0 : 1;
            break;
          }
          case 'D_Flip_Flop': {
            const D = inputValues[0];
            const CLK = inputValues[1];
            const prevCLK = prevInputValues[1];
            let Q = shape.state !== undefined ? shape.state : 0;
            
            // Rising edge detection
            if (CLK && !prevCLK) {
              Q = D ? 1 : 0;
            }
            
            shape.state = Q;
            if (shape.outputs[0]) shape.outputs[0].value = Q;
            if (shape.outputs[1]) shape.outputs[1].value = Q === 1 ? 0 : 1;
            break;
          }
          case 'T_Flip_Flop': {
            const T = inputValues[0];
            const CLK = inputValues[1];
            const prevCLK = prevInputValues[1];
            let Q = shape.state !== undefined ? shape.state : 0;
            
            // Rising edge detection
            if (CLK && !prevCLK) {
              if (T) Q = Q === 1 ? 0 : 1;
            }
            
            shape.state = Q;
            if (shape.outputs[0]) shape.outputs[0].value = Q;
            if (shape.outputs[1]) shape.outputs[1].value = Q === 1 ? 0 : 1;
            break;
          }
          case 'D_Latch': {
            const D = inputValues[0];
            const EN = inputValues[1];
            let Q = shape.state !== undefined ? shape.state : 0;
            
            if (EN) {
              Q = D ? 1 : 0;
            }
            
            shape.state = Q;
            if (shape.outputs[0]) shape.outputs[0].value = Q;
            if (shape.outputs[1]) shape.outputs[1].value = Q === 1 ? 0 : 1;
            break;
          }
          case 'JK_Flip_Flop': {
            const J = inputValues[0];
            const K = inputValues[1];
            const CLK = inputValues[2];
            const prevCLK = prevInputValues[2];
            let Q = shape.state !== undefined ? shape.state : 0;
            
            // Rising edge detection
            if (CLK && !prevCLK) {
              if (J && !K) Q = 1;
              else if (!J && K) Q = 0;
              else if (J && K) Q = Q === 1 ? 0 : 1;
            }
            
            shape.state = Q;
            if (shape.outputs[0]) shape.outputs[0].value = Q;
            if (shape.outputs[1]) shape.outputs[1].value = Q === 1 ? 0 : 1;
            break;
          }
          case 'PushButton':
            if (shape.outputs[0]) shape.outputs[0].value = shape.isPressed ? 1 : 0;
            break;
          case 'HighConstant':
            if (shape.outputs[0]) shape.outputs[0].value = 1;
            break;
          case 'LowConstant':
            if (shape.outputs[0]) shape.outputs[0].value = 0;
            break;
          case 'ToggleSwitch':
            // Value is toggled via interaction, logic just propagates it
            break;
          case 'PassSwitch':
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] && shape.state) ? 1 : 0;
            break;
          case 'OutPutL':
            shape.color = inputValues[0] ? (shape.onColor || '#22c55e') : (shape.offColor || '#3b82f6');
            break;
          case 'Oscilloscope':
            if (!shape.state) shape.state = { history: [[], [], [], []] };
            if (!shape.state.history) shape.state.history = [[], [], [], []];
            
            inputValues.forEach((v, i) => {
              if (i < 4) {
                const val = typeof v === 'number' ? v : (v ? 1 : 0);
                shape.state.history[i].push(val);
                if (shape.state.history[i].length > 100) shape.state.history[i].shift();
              }
            });
            break;
          case 'Voltmeter':
          case 'Ammeter':
          case 'Probe':
            // These are measurement tools, they just display the input value
            shape.state = inputValues[0];
            break;
          case 'MUX_2to1': {
            const in0 = inputValues[0];
            const in1 = inputValues[1];
            const sel = inputValues[2];
            if (shape.outputs[0]) shape.outputs[0].value = sel ? in1 : in0;
            break;
          }
          case 'MUX_4to1': {
            const in0 = inputValues[0];
            const in1 = inputValues[1];
            const in2 = inputValues[2];
            const in3 = inputValues[3];
            const s0 = inputValues[4];
            const s1 = inputValues[5];
            const sel = (s1 ? 2 : 0) | (s0 ? 1 : 0);
            const val = [in0, in1, in2, in3][sel];
            if (shape.outputs[0]) shape.outputs[0].value = val;
            break;
          }
          case 'Half_Adder': {
            const a = inputValues[0] ? 1 : 0;
            const b = inputValues[1] ? 1 : 0;
            if (shape.outputs[0]) shape.outputs[0].value = a ^ b;
            if (shape.outputs[1]) shape.outputs[1].value = a & b;
            break;
          }
          case 'Full_Adder': {
            const a = inputValues[0] ? 1 : 0;
            const b = inputValues[1] ? 1 : 0;
            const cin = inputValues[2] ? 1 : 0;
            const sum = a ^ b ^ cin;
            const cout = (a & b) | (cin & (a ^ b));
            if (shape.outputs[0]) shape.outputs[0].value = sum;
            if (shape.outputs[1]) shape.outputs[1].value = cout;
            break;
          }
          case 'Adder_4bit': {
            let cin = inputValues[8] ? 1 : 0;
            for (let i = 0; i < 4; i++) {
              const a = inputValues[i] ? 1 : 0;
              const b = inputValues[i + 4] ? 1 : 0;
              const sum = a ^ b ^ cin;
              cin = (a & b) | (cin & (a ^ b));
              if (shape.outputs[i]) shape.outputs[i].value = sum;
            }
            if (shape.outputs[4]) shape.outputs[4].value = cin;
            break;
          }
          case 'Adder_8bit': {
            let cin = inputValues[16] ? 1 : 0;
            for (let i = 0; i < 8; i++) {
              const a = inputValues[i] ? 1 : 0;
              const b = inputValues[i + 8] ? 1 : 0;
              const sum = a ^ b ^ cin;
              cin = (a & b) | (cin & (a ^ b));
              if (shape.outputs[i]) shape.outputs[i].value = sum;
            }
            if (shape.outputs[8]) shape.outputs[8].value = cin;
            break;
          }
          case 'SR_Latch':
          case 'SR_Latch_Inv': {
            let s = inputValues[0] ? 1 : 0;
            let r = inputValues[1] ? 1 : 0;
            if (shape.type === 'SR_Latch_Inv') {
              s = s ? 0 : 1;
              r = r ? 0 : 1;
            }
            let q = shape.state !== undefined ? shape.state : 0;
            if (s && !r) q = 1;
            else if (!s && r) q = 0;
            // s=1, r=1 is invalid for SR latch, usually keeps state or goes to meta
            shape.state = q;
            if (shape.outputs[0]) shape.outputs[0].value = q;
            if (shape.outputs[1]) shape.outputs[1].value = q ? 0 : 1;
            break;
          }
          case 'Comparator': {
            const pos = typeof inputValues[0] === 'number' ? inputValues[0] : (inputValues[0] ? 5 : 0);
            const neg = typeof inputValues[1] === 'number' ? inputValues[1] : (inputValues[1] ? 5 : 0);
            if (shape.outputs[0]) shape.outputs[0].value = pos > neg ? 1 : 0;
            break;
          }
          case 'IC74160':
          case 'IC74161': {
            // 4-bit binary/decade counter
            // Inputs: 0: CLK, 1: CLEAR (active low), 2: LOAD (active low), 3: ENP, 4: ENT, 5-8: D0-D3
            const clk = inputValues[0];
            const clear = inputValues[1];
            const load = inputValues[2];
            const enp = inputValues[3];
            const ent = inputValues[4];
            const prevClk = prevInputValues[0];
            
            let count = shape.state !== undefined ? shape.state : 0;
            const isDecade = shape.type === 'IC74160';
            const maxCount = isDecade ? 10 : 16;
            
            if (!clear) {
              count = 0;
            } else if (clk && !prevClk) { // Rising edge
              if (!load) {
                count = (inputValues[5] ? 1 : 0) | (inputValues[6] ? 2 : 0) | (inputValues[7] ? 4 : 0) | (inputValues[8] ? 8 : 0);
                if (isDecade && count > 9) count = 0;
              } else if (enp && ent) {
                count = (count + 1) % maxCount;
              }
            }
            
            shape.state = count;
            if (shape.outputs[0]) shape.outputs[0].value = (count & 1) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (count & 2) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = (count & 4) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = (count & 8) ? 1 : 0;
            if (shape.outputs[4]) shape.outputs[4].value = (count === (maxCount - 1) && ent) ? 1 : 0; // RCO
            break;
          }
          case 'IC74192':
          case 'IC74193': {
            // Synchronous Up/Down Counter
            // Inputs: 0: UP, 1: DN, 2: PL (active low), 3: MR (active high), 4-7: D0-D3
            // Outputs: 0-3: Q0-Q3, 4: TCU (active low), 5: TCD (active low)
            const up = inputValues[0];
            const dn = inputValues[1];
            const pl = inputValues[2];
            const mr = inputValues[3];
            const d = [inputValues[4], inputValues[5], inputValues[6], inputValues[7]];
            const prevUp = prevInputValues[0];
            const prevDn = prevInputValues[1];
            
            if (shape.state === undefined || typeof shape.state !== 'number') shape.state = 0;
            
            const max = (shape.type === 'IC74192') ? 9 : 15;
            
            if (mr) {
              shape.state = 0;
            } else if (!pl) {
              shape.state = (d[0] ? 1 : 0) | (d[1] ? 2 : 0) | (d[2] ? 4 : 0) | (d[3] ? 8 : 0);
            } else {
              // Rising edge for UP (while DN is HIGH)
              if (up && !prevUp && dn) {
                shape.state = (shape.state + 1) > max ? 0 : shape.state + 1;
              }
              // Rising edge for DN (while UP is HIGH)
              if (dn && !prevDn && up) {
                shape.state = (shape.state - 1) < 0 ? max : shape.state - 1;
              }
            }
            
            // Outputs
            for (let i = 0; i < 4; i++) {
              if (shape.outputs[i]) shape.outputs[i].value = (shape.state & (1 << i)) ? 1 : 0;
            }
            // TCU (Terminal Count Up) - Active Low
            if (shape.outputs[4]) shape.outputs[4].value = (shape.state === max && !up) ? 0 : 1;
            // TCD (Terminal Count Down) - Active Low
            if (shape.outputs[5]) shape.outputs[5].value = (shape.state === 0 && !dn) ? 0 : 1;
            break;
          }
          case 'IC7493': {
            // 4-bit binary counter (asynchronous)
            // Inputs: 0: CKA, 1: CKB, 2: R0(1), 3: R0(2)
            // Outputs: 0: QA, 1: QB, 2: QC, 3: QD
            const cka = inputValues[0];
            const ckb = inputValues[1];
            const r01 = inputValues[2];
            const r02 = inputValues[3];
            const prevCka = prevInputValues[0];
            const prevCkb = prevInputValues[1];
            
            if (!shape.state) shape.state = { qa: 0, qbcd: 0 };
            
            if (r01 && r02) {
              shape.state.qa = 0;
              shape.state.qbcd = 0;
            } else {
              // Falling edge for CKA
              if (!cka && prevCka) {
                shape.state.qa = (shape.state.qa + 1) % 2;
              }
              // Falling edge for CKB
              if (!ckb && prevCkb) {
                shape.state.qbcd = (shape.state.qbcd + 1) % 8;
              }
            }
            
            if (shape.outputs[0]) shape.outputs[0].value = shape.state.qa;
            if (shape.outputs[1]) shape.outputs[1].value = (shape.state.qbcd & 1) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = (shape.state.qbcd & 2) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = (shape.state.qbcd & 4) ? 1 : 0;
            break;
          }
          case 'IC74138': {
            // 3-to-8 decoder
            // Inputs: 0-2: A, B, C; 3: G1 (active high); 4: G2A (active low); 5: G2B (active low)
            const a = inputValues[0];
            const b = inputValues[1];
            const c = inputValues[2];
            const g1 = inputValues[3];
            const g2a = inputValues[4];
            const g2b = inputValues[5];
            
            const enabled = g1 && !g2a && !g2b;
            const select = (a ? 1 : 0) | (b ? 2 : 0) | (c ? 4 : 0);
            
            for (let i = 0; i < 8; i++) {
              if (shape.outputs[i]) shape.outputs[i].value = (enabled && select === i) ? 0 : 1; // Active low outputs
            }
            break;
          }
          case 'IC74151': {
            // 8-to-1 mux
            // Inputs: 0-7: D0-D7; 8-10: A, B, C; 11: STROBE (active low)
            const select = (inputValues[8] ? 1 : 0) | (inputValues[9] ? 2 : 0) | (inputValues[10] ? 4 : 0);
            const strobe = inputValues[11];
            const y = (!strobe) ? (inputValues[select] ? 1 : 0) : 0;
            if (shape.outputs[0]) shape.outputs[0].value = y;
            if (shape.outputs[1]) shape.outputs[1].value = y ? 0 : 1; // W (inverted Y)
            break;
          }
          case 'IC74153': {
            // Dual 4-to-1 mux
            // Inputs: 0-3: 1D0-1D3; 4: 1G (active low); 5-8: 2D0-2D3; 9: 2G (active low); 10-11: A, B (common select)
            const select = (inputValues[10] ? 1 : 0) | (inputValues[11] ? 2 : 0);
            const g1 = inputValues[4];
            const g2 = inputValues[9];
            
            if (shape.outputs[0]) shape.outputs[0].value = (!g1) ? (inputValues[select] ? 1 : 0) : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (!g2) ? (inputValues[5 + select] ? 1 : 0) : 0;
            break;
          }
          case 'IC7408':
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] && inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (inputValues[2] && inputValues[3]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = (inputValues[4] && inputValues[5]) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = (inputValues[6] && inputValues[7]) ? 1 : 0;
            break;
          case 'IC7400':
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] && inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[2] && inputValues[3]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = !(inputValues[4] && inputValues[5]) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = !(inputValues[6] && inputValues[7]) ? 1 : 0;
            break;
          case 'IC7432':
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] || inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (inputValues[2] || inputValues[3]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = (inputValues[4] || inputValues[5]) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = (inputValues[6] || inputValues[7]) ? 1 : 0;
            break;
          case 'IC7402':
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] || inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[2] || inputValues[3]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = !(inputValues[4] || inputValues[5]) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = !(inputValues[6] || inputValues[7]) ? 1 : 0;
            break;
          case 'IC7486':
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] !== inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (inputValues[2] !== inputValues[3]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = (inputValues[4] !== inputValues[5]) ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = (inputValues[6] !== inputValues[7]) ? 1 : 0;
            break;
          case 'IC7404':
            if (shape.outputs[0]) shape.outputs[0].value = !inputValues[0] ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !inputValues[1] ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = !inputValues[2] ? 1 : 0;
            if (shape.outputs[3]) shape.outputs[3].value = !inputValues[3] ? 1 : 0;
            if (shape.outputs[4]) shape.outputs[4].value = !inputValues[4] ? 1 : 0;
            if (shape.outputs[5]) shape.outputs[5].value = !inputValues[5] ? 1 : 0;
            break;
          case 'IC7445': {
            const bcd = inputValues.slice(0, 4).reverse().map(v => v ? '1' : '0').join('');
            const segments = bcdToSegments(bcd);
            segments.forEach((val, i) => {
              if (shape.outputs[i]) shape.outputs[i].value = val;
            });
            break;
          }
          case 'IC7447': {
            // BCD to 7-Segment Decoder
            const bcd = inputValues.slice(0, 4).reverse().map(v => v ? '1' : '0').join('');
            const segments = bcdToSegments(bcd);
            segments.forEach((val, i) => {
              if (shape.outputs[i]) shape.outputs[i].value = val;
            });
            break;
          }
          case 'IC7448': {
            // BCD to 7-Segment Decoder (Common Cathode / Active High outputs)
            // Inputs: 0: A, 1: B, 2: C, 3: D, 4: LT, 5: RBI, 6: BI
            const a = inputValues[0];
            const b = inputValues[1];
            const c = inputValues[2];
            const d = inputValues[3];
            const lt = inputValues[4];
            const rbi = inputValues[5];
            const bi = inputValues[6];

            if (!bi) {
              // Blanking input active (active low)
              shape.outputs.forEach(o => o.value = 0);
            } else if (!lt) {
              // Lamp test active (active low)
              shape.outputs.forEach(o => o.value = 1);
            } else {
              const bcdValue = (a ? 1 : 0) | (b ? 2 : 0) | (c ? 4 : 0) | (d ? 8 : 0);
              const bcdStrMSB = [d, c, b, a].map(v => v ? '1' : '0').join('');
              
              const segments = bcdToSegments(bcdStrMSB);
              
              // If RBI is active (low) and BCD is 0, blank display
              if (!rbi && bcdValue === 0) {
                shape.outputs.forEach(o => o.value = 0);
              } else {
                segments.forEach((val, i) => {
                  if (shape.outputs[i]) shape.outputs[i].value = val;
                });
              }
            }
            break;
          }
          case 'IC7490': {
            // Decade Counter
            // Inputs: 0: CP0, 1: CP1, 2: MR1, 3: MR2, 4: MS1, 5: MS2
            const cp0 = inputValues[0];
            const prevCp0 = prevInputValues[0];
            const cp1 = inputValues[1];
            const prevCp1 = prevInputValues[1];
            const mr = inputValues[2] && inputValues[3];
            const ms = inputValues[4] && inputValues[5];
            
            let q0 = shape.state?.q0 ?? 0;
            let q123 = shape.state?.q123 ?? 0; // 3-bit counter for CP1
            
            if (mr) {
              q0 = 0;
              q123 = 0;
            } else if (ms) {
              q0 = 1;
              q123 = 4; // Binary 100 -> Q3=1, Q2=0, Q1=0. Combined with Q0=1 gives 1001 (9)
            } else {
              // CP0 triggers Q0
              if (prevCp0 === 1 && cp0 === 0) { // Falling edge
                q0 = q0 === 0 ? 1 : 0;
              }
              // CP1 triggers Q1, Q2, Q3
              if (prevCp1 === 1 && cp1 === 0) { // Falling edge
                q123 = (q123 + 1) % 5; // Decade counter part (mod 5)
              }
            }
            
            shape.state = { q0, q123 };
            if (shape.outputs[0]) shape.outputs[0].value = q0;
            if (shape.outputs[1]) shape.outputs[1].value = (q123 & 1);
            if (shape.outputs[2]) shape.outputs[2].value = (q123 & 2) >> 1;
            if (shape.outputs[3]) shape.outputs[3].value = (q123 & 4) >> 2;
            break;
          }
          case 'IC555':
          case 'IC555_Simple': {
            let trig, thres, reset, vcc = 1, gnd = 0;
            if (shape.inputs.length === 3) {
              // Simple version: 0: TRIG, 1: THRES, 2: RESET
              trig = inputValues[0];
              thres = inputValues[1];
              reset = inputValues[2];
            } else {
              // Complex version: 0: RES, 1: TRI, 2: VCC, 3: DIS, 4: THR, 5: CON, 6: GND
              reset = inputValues[0];
              trig = inputValues[1];
              vcc = inputValues[2];
              thres = inputValues[4];
              gnd = inputValues[6];
            }
            
            const mode = shape.mode || 'astable';
            let q = shape.state?.q ?? 0;
            const now = Date.now();

            if (!shape.state) shape.state = { q: 0 };

            if (!vcc || gnd) {
              q = 0;
            } else if (reset === 0) {
              // Reset is active low
              q = 0;
            } else {
              if (mode === 'astable') {
                const freq = shape.frequency || 1;
                const periodMs = 1000 / freq;
                q = Math.floor(now / (periodMs / 2)) % 2 === 0 ? 1 : 0;
              } else if (mode === 'monostable') {
                const R = shape.resistance || 10000;
                const C = shape.capacitance || 0.00001;
                const T_ms = 1.1 * R * C * 1000;
                
                const prevTrig = shape.state?.lastTrig ?? shape.state?.lastTrigger ?? 1;
                // Trigger on falling edge (1 -> 0)
                if (prevTrig === 1 && trig === 0) {
                  shape.state.pulseEndTime = now + T_ms;
                  q = 1;
                } else if (now < (shape.state?.pulseEndTime || 0)) {
                  q = 1;
                } else {
                  q = 0;
                }
              } else if (mode === 'bistable') {
                // TRI sets (active low), THR resets (active high)
                if (!trig) q = 1;
                else if (thres) q = 0;
              }
            }

            shape.state.lastTrig = trig;
            shape.state.lastTrigger = trig;
            shape.state.q = q;
            if (shape.outputs[0]) shape.outputs[0].value = q;
            break;
          }
          case 'IC7410':
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] && inputValues[1] && inputValues[2]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[3] && inputValues[4] && inputValues[5]) ? 1 : 0;
            if (shape.outputs[2]) shape.outputs[2].value = !(inputValues[6] && inputValues[7] && inputValues[8]) ? 1 : 0;
            break;
          case 'IC7420':
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] && inputValues[1] && inputValues[2] && inputValues[3]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[4] && inputValues[5] && inputValues[6] && inputValues[7]) ? 1 : 0;
            break;
          case 'IC7430':
            if (shape.outputs[0]) shape.outputs[0].value = !inputValues.every(v => v) ? 1 : 0;
            break;
          case 'IC4013': {
            // Dual D Flip-Flop
            const d1 = inputValues[0], clk1 = inputValues[1], r1 = inputValues[2], s1 = inputValues[3];
            const d2 = inputValues[4], clk2 = inputValues[5], r2 = inputValues[6], s2 = inputValues[7];
            const prevClk1 = prevInputValues[1], prevClk2 = prevInputValues[5];
            if (!shape.state) shape.state = { q1: 0, q2: 0 };
            if (r1) shape.state.q1 = 0; else if (s1) shape.state.q1 = 1; else if (clk1 && !prevClk1) shape.state.q1 = d1 ? 1 : 0;
            if (r2) shape.state.q2 = 0; else if (s2) shape.state.q2 = 1; else if (clk2 && !prevClk2) shape.state.q2 = d2 ? 1 : 0;
            if (shape.outputs[0]) shape.outputs[0].value = shape.state.q1;
            if (shape.outputs[1]) shape.outputs[1].value = shape.state.q1 ? 0 : 1;
            if (shape.outputs[2]) shape.outputs[2].value = shape.state.q2;
            if (shape.outputs[3]) shape.outputs[3].value = shape.state.q2 ? 0 : 1;
            break;
          }
          case 'IC4017': {
            // Decade Counter
            const clk = inputValues[0], clken = inputValues[1], reset = inputValues[2];
            const prevClk = prevInputValues[0];
            if (!shape.state || typeof shape.state !== 'object') shape.state = { count: 0 };
            if (reset) shape.state.count = 0;
            else if (clk && !prevClk && !clken) shape.state.count = (shape.state.count + 1) % 10;
            for (let i = 0; i < 10; i++) if (shape.outputs && shape.outputs[i]) shape.outputs[i].value = (shape.state.count === i) ? 1 : 0;
            if (shape.outputs && shape.outputs[10]) shape.outputs[10].value = (shape.state.count < 5) ? 1 : 0; // Carry out
            break;
          }
          case 'LM358':
          case 'LM324':
          case 'LM311':
            // Comparator logic for all
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] > inputValues[1]) ? 1 : 0;
            if (shape.outputs[1] && inputValues.length > 3) shape.outputs[1].value = (inputValues[2] > inputValues[3]) ? 1 : 0;
            break;
          case 'LM317':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'LM7805':
          case 'LM7905':
          case 'VoltageRegulator_R3':
            // Simple regulator: Output high if Input is high
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'Flash_Memory':
          case 'SRAM':
          case 'EEPROM':
          case 'Crystal_Oscillator':
          case 'USB_Interface':
            // Simple pass-through for demo
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'Reset_Button':
            if (shape.outputs[0]) shape.outputs[0].value = shape.isPressed ? 1 : 0;
            break;
          case 'LED_SMD':
            shape.color = inputValues[0] ? (shape.onColor || '#22c55e') : (shape.offColor || '#374151');
            break;
          case 'IC74HC595': {
            const data = inputValues[0];
            const clk = inputValues[1];
            const latch = inputValues[2];
            const prevInputs = shape.prevInputs || [0, 0, 0];
            const prevClk = prevInputs[1] === 1 || prevInputs[1] === '1';
            const prevLatch = prevInputs[2] === 1 || prevInputs[2] === '1';
            
            if (!shape.state || typeof shape.state !== 'object' || !shape.state.storageReg) {
              shape.state = { shiftReg: Array(8).fill(0), storageReg: Array(8).fill(0) };
            }
            
            // Shift on rising edge of clock
            if (clk && !prevClk) {
              shape.state.shiftReg.unshift(data ? 1 : 0);
              shape.state.shiftReg.pop();
            }
            
            // Latch on rising edge of latch
            if (latch && !prevLatch) {
              shape.state.storageReg = [...shape.state.shiftReg];
            }
            
            // Update outputs
            if (Array.isArray(shape.state.storageReg)) {
              shape.state.storageReg.forEach((val: number, i: number) => {
                if (shape.outputs[i]) shape.outputs[i].value = val;
              });
            }
            break;
          }
          case 'Display4Digit': {
            // 8 segments (A-G, DP) + 4 digits (D1-D4)
            if (!shape.state) {
              shape.state = {
                digitSegments: Array(4).fill(0).map(() => Array(8).fill(0))
              };
            }
            // Update segments for active digits (multiplexing simulation)
            for (let d = 0; d < 4; d++) {
              // Assume active HIGH for digit selector (common cathode style for simulation)
              const isDigitActive = inputValues[8 + d];
              if (isDigitActive) {
                for (let s = 0; s < 8; s++) {
                  shape.state.digitSegments[d][s] = inputValues[s] ? 1 : 0;
                }
              }
            }
            break;
          }
          case 'Buzzer':
            // Visual feedback handled in rendering
            break;
          case 'Motor':
            if (!shape.state) shape.state = { rotation: 0 };
            if (inputValues[0]) {
              shape.state.rotation = (shape.state.rotation + 15) % 360;
            }
            break;
          case 'RGB_LED':
            // Inputs: 0:R, 1:G, 2:B
            const r = inputValues[0] ? 255 : 0;
            const g = inputValues[1] ? 255 : 0;
            const b = inputValues[2] ? 255 : 0;
            shape.color = `rgb(${r},${g},${b})`;
            break;
          case 'OLED_Display':
            // Simple display simulation
            if (!shape.state) shape.state = { text: 'OLED READY' };
            if (inputValues[0]) shape.state.text = 'SIGNAL HIGH';
            else shape.state.text = 'SIGNAL LOW';
            break;
          case 'IC74147': {
            // 10-line to 4-line Priority Encoder (Active Low)
            // Inputs 1-9 (inputValues[0-8])
            let highest = -1;
            for (let i = 8; i >= 0; i--) {
              if (!inputValues[i]) {
                highest = i + 1;
                break;
              }
            }
            const bcd = highest === -1 ? 0xF : (~highest & 0xF);
            for (let i = 0; i < 4; i++) {
              if (shape.outputs[i]) shape.outputs[i].value = (bcd >> i) & 1;
            }
            break;
          }
          case 'IC7485': {
            // 4-bit Magnitude Comparator
            // A: in0-3, B: in4-7, Cascading: in8-10
            const a = (inputValues[0] ? 1 : 0) | (inputValues[1] ? 2 : 0) | (inputValues[2] ? 4 : 0) | (inputValues[3] ? 8 : 0);
            const b = (inputValues[4] ? 1 : 0) | (inputValues[5] ? 2 : 0) | (inputValues[6] ? 4 : 0) | (inputValues[7] ? 8 : 0);
            let altb = a < b ? 1 : 0;
            let aeqb = a === b ? 1 : 0;
            let agtb = a > b ? 1 : 0;
            if (shape.outputs[0]) shape.outputs[0].value = altb;
            if (shape.outputs[1]) shape.outputs[1].value = aeqb;
            if (shape.outputs[2]) shape.outputs[2].value = agtb;
            break;
          }
          case 'IC74181': {
            // 4-bit ALU (74181)
            // Inputs: 0: A, 1: B, 2: S (Select), 3: M (Mode), 4: Cn (Carry in)
            // Note: In a real 74181, A and B are 4-bit. Here we use simplified inputs for demo.
            // Let's assume A and B are 4-bit if we have enough inputs, or just 1-bit for simplicity.
            // Based on createShape, it has A, B, S, M, Cn as single inputs.
            // Let's make it work as a 1-bit ALU for now but with proper mode/select logic.
            const a = inputValues[0] ? 1 : 0;
            const b = inputValues[1] ? 1 : 0;
            const s = inputValues[2] ? 1 : 0; // Simplified select
            const m = inputValues[3] ? 1 : 0; // 1 for Logic, 0 for Arithmetic
            const cn = inputValues[4] ? 1 : 0; // Active low carry in
            
            let f = 0;
            if (m) {
              // Logic Mode (M=1)
              if (s) f = a | b; // OR
              else f = a & b;   // AND
            } else {
              // Arithmetic Mode (M=0)
              if (s) f = (a + b + (cn ? 0 : 1)) % 2; // ADD with carry
              else f = (a - b - (cn ? 1 : 0) + 2) % 2; // SUB with borrow
            }
            
            if (shape.outputs[0]) shape.outputs[0].value = f;
            if (shape.outputs[1]) shape.outputs[1].value = (a + b + (cn ? 0 : 1) > 1) ? 0 : 1; // Simplified Cn+4
            if (shape.outputs[2]) shape.outputs[2].value = (a === b) ? 1 : 0;
            break;
          }
          case 'IC4013': {
            // Dual D Flip-Flop
            const d = inputValues[0];
            const clk = inputValues[1];
            const prevClk = shape.prevInputs?.[1] === 1 || shape.prevInputs?.[1] === '1';
            if (!shape.state) shape.state = { q: 0 };
            if (clk && !prevClk) {
              shape.state.q = d ? 1 : 0;
            }
            if (shape.outputs[0]) shape.outputs[0].value = shape.state.q;
            if (shape.outputs[1]) shape.outputs[1].value = shape.state.q ? 0 : 1;
            break;
          }
          case 'IC4066': {
            // Quad Bilateral Switch
            const sig = inputValues[0];
            const ctrl = inputValues[1];
            if (shape.outputs[0]) shape.outputs[0].value = ctrl ? (sig ? 1 : 0) : 0;
            break;
          }
          case 'Arduino_UNO_R3': {
            // Simple blink simulation for Pin 13 (internal)
            if (!shape.state) shape.state = { blink: 0, lastTime: Date.now() };
            const now = Date.now();
            if (now - shape.state.lastTime > 500) {
              shape.state.blink = shape.state.blink ? 0 : 1;
              shape.state.lastTime = now;
            }
            // If we had outputs defined for Arduino, we'd set them here
            break;
          }
          case 'ATmega16U2':
          case 'Power_Jack':
          case 'ICSP_Header':
          case 'Pin_Header_Digital':
          case 'Pin_Header_Analog':
            // Passive/Interface components: pass-through
            inputValues.forEach((val, i) => {
              if (shape.outputs[i]) shape.outputs[i].value = val ? 1 : 0;
            });
            break;
          case 'ATmega328P': {
            // 8 inputs, 8 outputs. Default: simple counter if D0 is high, else pass-through
            if (inputValues[0]) {
              let count = shape.state?.count ?? 0;
              count = (count + 1) % 256;
              shape.state = { count };
              for (let i = 0; i < 8; i++) {
                if (shape.outputs[i]) shape.outputs[i].value = (count >> i) & 1;
              }
            } else {
              for (let i = 0; i < 8; i++) {
                if (shape.outputs[i]) shape.outputs[i].value = inputValues[i+1] ? 1 : 0;
              }
            }
            break;
          }
          case 'IC4001': // NOR
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] || inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[2] || inputValues[3]) ? 1 : 0;
            break;
          case 'IC4011': // NAND
            if (shape.outputs[0]) shape.outputs[0].value = !(inputValues[0] && inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = !(inputValues[2] && inputValues[3]) ? 1 : 0;
            break;
          case 'IC4071': // OR
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] || inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (inputValues[2] || inputValues[3]) ? 1 : 0;
            break;
          case 'IC4081': // AND
            if (shape.outputs[0]) shape.outputs[0].value = (inputValues[0] && inputValues[1]) ? 1 : 0;
            if (shape.outputs[1]) shape.outputs[1].value = (inputValues[2] && inputValues[3]) ? 1 : 0;
            break;
          case 'IC4069': // NOT
            for (let i = 0; i < 6; i++) {
              if (shape.outputs[i]) shape.outputs[i].value = !inputValues[i] ? 1 : 0;
            }
            break;
          case 'LM386':
            // Audio Amp: Simple buffer
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'Opto4N35':
            // Optocoupler: Output high if Input high
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] ? 1 : 0;
            break;
          case 'DisplayBCD': {
            const bcdStr = [inputValues[3], inputValues[2], inputValues[1], inputValues[0]].map(v => v ? '1' : '0').join('');
            const segments = bcdToSegments(bcdStr);
            if (!shape.state) shape.state = {};
            shape.state.segments = segments;
            break;
          }
          case 'Battery':
          case 'VCC':
            if (shape.outputs[0]) shape.outputs[0].value = 1;
            if (shape.type === 'Battery' && shape.outputs[1]) shape.outputs[1].value = 0;
            break;
          case 'DC_Voltage_Source':
          case 'Battery':
          case 'VCC':
            if (shape.outputs[0]) shape.outputs[0].value = shape.voltage || 5;
            if (shape.type === 'Battery' && shape.outputs[1]) shape.outputs[1].value = 0;
            break;
          case 'AC_Voltage_Source': {
            const now = Date.now();
            const freq = shape.frequency || 1;
            const amp = shape.voltage || 5;
            const phase = shape.phase || 0;
            const offset = shape.offset || 0;
            const newValue = offset + amp * Math.sin(now / 1000 * 2 * Math.PI * freq + (phase * Math.PI / 180));
            if (shape.outputs[0]) shape.outputs[0].value = newValue;
            break;
          }
          case 'Step_Voltage_Source': {
            const now = Date.now();
            const freq = shape.frequency || 1;
            const amp = shape.voltage || 5;
            const duty = (shape.dutyCycle || 50) / 100;
            const offset = shape.offset || 0;
            const period = 1 / freq;
            const t = (now / 1000) % period;
            const newValue = offset + (t < period * duty ? amp : 0);
            if (shape.outputs[0]) shape.outputs[0].value = newValue;
            break;
          }
          case 'GND':
            if (shape.outputs[0]) shape.outputs[0].value = 0;
            break;
          case 'Resistor':
          case 'Capacitor':
          case 'Inductor':
          case 'Diode':
          case 'LED': {
            // Pass-through + update state
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0];
            if (!shape.state) shape.state = {};
            shape.state.isOn = inputValues[0] > 0.5;
            break;
          }
          case 'Fuse':
          case 'Coil':
          case 'Transformer':
            // Pass-through
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0];
            if (shape.type === 'Transformer' && shape.outputs[1]) shape.outputs[1].value = inputValues[1];
            break;
          case 'Regulator':
            // Simple regulator: output fixed voltage if input is higher
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] > 7 ? 5 : 0;
            break;
          case 'Transistor_NPN':
          case 'MOSFET_N':
          case 'JFET_N': {
            const gate = inputValues[0];
            const drain = inputValues[1];
            const threshold = shape.type === 'Transistor_NPN' ? 0.7 : 2.0;
            if (shape.outputs[1]) shape.outputs[1].value = gate > threshold ? drain : 0;
            break;
          }
          case 'Transistor_PNP':
          case 'MOSFET_P':
          case 'JFET_P': {
            const gate = inputValues[0];
            const drain = inputValues[1];
            const threshold = shape.type === 'Transistor_PNP' ? 0.7 : 2.0;
            if (shape.outputs[1]) shape.outputs[1].value = gate < threshold ? drain : 0;
            break;
          }
          case 'Potentiometer': {
            const v1 = inputValues[0];
            const v2 = inputValues[1];
            const ratio = (shape.resistance || 50) / 100; // Using resistance as % for now
            if (shape.outputs[0]) shape.outputs[0].value = v1 + (v2 - v1) * ratio;
            break;
          }
          case 'Relay':
          case 'Relay_SPDT':
          case 'Relay_DPDT': {
            const coil = Math.abs(inputValues[0] - inputValues[1]) > 3; // 3V threshold for relay
            if (shape.type === 'Relay') {
              const com = inputValues[2];
              if (shape.outputs[0]) shape.outputs[0].value = coil ? com : 0;
              if (shape.outputs[1]) shape.outputs[1].value = !coil ? com : 0;
            } else if (shape.type === 'Relay_SPDT') {
              const com = inputValues[2];
              if (shape.outputs[1]) shape.outputs[1].value = !coil ? com : 0; // NC
              if (shape.outputs[2]) shape.outputs[2].value = coil ? com : 0; // NO
            } else if (shape.type === 'Relay_DPDT') {
              const com1 = inputValues[2];
              const com2 = inputValues[5];
              if (shape.outputs[1]) shape.outputs[1].value = !coil ? com1 : 0; // NC1
              if (shape.outputs[2]) shape.outputs[2].value = coil ? com1 : 0; // NO1
              if (shape.outputs[4]) shape.outputs[4].value = !coil ? com2 : 0; // NC2
              if (shape.outputs[5]) shape.outputs[5].value = coil ? com2 : 0; // NO2
            }
            break;
          }
          case 'Switch_SPST':
            if (shape.outputs[0]) shape.outputs[0].value = shape.state ? inputValues[0] : 0;
            break;
          case 'Switch_SPDT':
            if (shape.outputs[0]) shape.outputs[0].value = !shape.state ? inputValues[0] : 0;
            if (shape.outputs[1]) shape.outputs[1].value = shape.state ? inputValues[0] : 0;
            break;
          case 'OpAmp': {
            const pos = inputValues[0];
            const neg = inputValues[1];
            const vcc = inputValues[2] || 15;
            const vee = inputValues[3] || -15;
            const gain = 100000; // Open loop gain
            let out = (pos - neg) * gain;
            out = Math.min(Math.max(out, vee), vcc);
            if (shape.outputs[0]) shape.outputs[0].value = out;
            break;
          }
          case 'LB1':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] * (shape.gain || 1);
            break;
          case 'SUM1':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] - inputValues[1];
            break;
          case 'SUM2':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] + inputValues[1];
            break;
          case 'MUL1':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0] * inputValues[1];
            break;
          case 'Bridge_Rectifier': {
            const ac1 = inputValues[0];
            const ac2 = inputValues[1];
            const diff = Math.abs(ac1 - ac2);
            if (shape.outputs[0]) shape.outputs[0].value = diff; // +
            if (shape.outputs[1]) shape.outputs[1].value = 0; // -
            break;
          }
          case 'Darlington_NPN': {
            const gate = inputValues[0];
            const drain = inputValues[1];
            if (shape.outputs[1]) shape.outputs[1].value = gate > 1.2 ? drain : 0;
            break;
          }
          case 'Darlington_PNP': {
            const gate = inputValues[0];
            const drain = inputValues[1];
            if (shape.outputs[1]) shape.outputs[1].value = gate < 1.2 ? drain : 0;
            break;
          }
          case 'SCR': {
            const anode = inputValues[0];
            const gate = inputValues[1];
            let isOn = shape.state?.isOn || false;
            if (gate > 0.7) isOn = true;
            if (anode < 0.1) isOn = false;
            if (!shape.state) shape.state = {};
            shape.state.isOn = isOn;
            if (shape.outputs[0]) shape.outputs[0].value = isOn ? anode : 0;
            break;
          }
          case 'DIAC': {
            const v = inputValues[0];
            let isOn = shape.state?.isOn || false;
            if (Math.abs(v) > 30) isOn = true;
            if (Math.abs(v) < 5) isOn = false;
            if (!shape.state) shape.state = {};
            shape.state.isOn = isOn;
            if (shape.outputs[0]) shape.outputs[0].value = isOn ? v : 0;
            break;
          }
          case 'TRIAC': {
            const mt1 = inputValues[0];
            const gate = inputValues[1];
            let isOn = shape.state?.isOn || false;
            if (Math.abs(gate) > 0.7) isOn = true;
            if (Math.abs(mt1) < 0.1) isOn = false;
            if (!shape.state) shape.state = {};
            shape.state.isOn = isOn;
            if (shape.outputs[0]) shape.outputs[0].value = isOn ? mt1 : 0;
            break;
          }
          case 'PWM_Block': {
            const now = Date.now();
            const period = 1000; // 1s
            const duty = (shape.dutyCycle || 50) / 100;
            const t = now % period;
            if (shape.outputs[0]) shape.outputs[0].value = t < period * duty ? 5 : 0;
            break;
          }
          case 'Variable_Capacitor':
          case 'Polarized_Capacitor':
          case 'Crystal':
          case 'Speaker':
          case 'Antenna':
          case 'Lamp':
          case 'Microphone':
          case 'LDR':
            if (shape.outputs[0]) shape.outputs[0].value = inputValues[0];
            break;
          case 'VCCS':
          case 'VCVS':
          case 'CCCS':
          case 'CCVS': {
            const ctrl = inputValues[0] - inputValues[1];
            const gain = shape.gain || 1;
            if (shape.outputs[0]) shape.outputs[0].value = ctrl * gain;
            break;
          }
        }
        // Update prevInputs for next iteration/frame to prevent multiple triggers
        shape.prevInputs = inputValues;
      });
    }

    return updatedShapes;
  }, [connectors, bcdToSegments]);

  // Run simulation periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setShapes(prev => evaluateCircuit(prev));
    }, 50); // Faster interval for smoother simulation and higher clock support
    return () => clearInterval(interval);
  }, [evaluateCircuit]);

  const generateTruthTable = () => {
    const inputShapes = shapes.filter(s => s.type === 'InputL');
    const outputShapes = shapes.filter(s => s.type === 'OutPutL');

    if (inputShapes.length === 0 || outputShapes.length === 0) {
      alert('Circuit must have at least one Logic Input and one Logic LED.');
      return;
    }

    if (inputShapes.length > 6) {
      alert('Too many inputs for truth table generation (max 6).');
      return;
    }

    const numCombinations = Math.pow(2, inputShapes.length);
    const rows: number[][] = [];

    for (let i = 0; i < numCombinations; i++) {
      const combination = i.toString(2).padStart(inputShapes.length, '0').split('').map(Number);
      
      // Setup test state
      let testShapes = shapes.map(s => ({ ...s, inputs: s.inputs.map(in_ => ({ ...in_ })), outputs: s.outputs.map(o => ({ ...o })) }));
      inputShapes.forEach((input, idx) => {
        const shapeIdx = testShapes.findIndex(s => s.id === input.id);
        if (shapeIdx !== -1 && testShapes[shapeIdx].outputs[0]) {
          testShapes[shapeIdx].outputs[0].value = combination[idx];
        }
      });

      // Run simulation on test state
      testShapes = evaluateCircuit(testShapes);

      // Collect results
      const results = outputShapes.map(output => {
        const shape = testShapes.find(s => s.id === output.id);
        const val = shape?.inputs[0]?.value;
        return val === 1 || val === '1' ? 1 : 0;
      });

      rows.push([...combination, ...results]);
    }

    setTruthTableData({
      inputs: inputShapes.map(s => s.label),
      outputs: outputShapes.map(s => s.label),
      rows
    });
    setIsTruthTableOpen(true);
  };

  const handleDragStart = (e: React.DragEvent, type: ShapeType) => {
    e.dataTransfer.setData('shapeType', type);
  };

  const handleAddItem = (type: ShapeType) => {
    let x = 400;
    let y = 300;
    let overlapping = true;
    const offset = 30;

    while (overlapping) {
      overlapping = shapes.some(s => Math.abs(s.x - x) < 20 && Math.abs(s.y - y) < 20);
      if (overlapping) {
        x += offset;
        y += offset;
      }
    }

    const newShape = createShape(type, x, y);
    setShapes(prev => [...prev, newShape]);
  };

  const handleLoadExample = (name: string) => {
    const example = EXAMPLES[name];
    if (example) {
      setShapes(example.shapes);
      setConnectors(example.connectors);
      setFileName(example.fileName);
    }
  };

  const handleAction = (action: string) => {
    switch (action) {
      case 'new':
        setShapes([]);
        setConnectors([]);
        setFileName('Untitled Circuit');
        setSelectedShape(null);
        setSelectedConnector(null);
        break;
      case 'ai-generate':
        handleAIGenerate();
        break;
      case 'save':
        const data: CircuitData = { fileName, shapes, connectors };
        const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.json`;
        a.click();
        break;
      case 'load':
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e: any) => {
          const file = e.target.files[0];
          const reader = new FileReader();
          reader.onload = (re) => {
            const loadedData = JSON.parse(re.target?.result as string) as CircuitData;
            setShapes(loadedData.shapes);
            setConnectors(loadedData.connectors);
            setFileName(loadedData.fileName);
          };
          reader.readAsText(file);
        };
        input.click();
        break;
      case 'copy':
        if (selectedShape) setClipboard({ ...selectedShape });
        break;
      case 'paste':
        if (clipboard) {
          const newShape = { 
            ...clipboard, 
            id: Math.random().toString(36).substr(2, 9),
            x: clipboard.x + 20,
            y: clipboard.y + 20
          };
          setShapes([...shapes, newShape]);
        }
        break;
      case 'cut':
        if (selectedShape) {
          setClipboard({ ...selectedShape });
          setShapes(shapes.filter(s => s.id !== selectedShape.id));
          setConnectors(connectors.filter(c => c.startShapeId !== selectedShape.id && c.endShapeId !== selectedShape.id));
          setSelectedShape(null);
        }
        break;
      case 'move-up':
        if (selectedShape) updateShape(selectedShape.id, { y: selectedShape.y - 10 });
        break;
      case 'move-down':
        if (selectedShape) updateShape(selectedShape.id, { y: selectedShape.y + 10 });
        break;
      case 'move-left':
        if (selectedShape) updateShape(selectedShape.id, { x: selectedShape.x - 10 });
        break;
      case 'move-right':
        if (selectedShape) updateShape(selectedShape.id, { x: selectedShape.x + 10 });
        break;
      case 'truth-table':
        generateTruthTable();
        break;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedShape) return;
      
      // Don't move if typing in an input
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          handleAction('move-up');
          break;
        case 'ArrowDown':
          e.preventDefault();
          handleAction('move-down');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleAction('move-left');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleAction('move-right');
          break;
        case 'Delete':
        case 'Backspace':
          e.preventDefault();
          setShapes(prev => prev.filter(s => s.id !== selectedShape.id));
          setConnectors(prev => prev.filter(c => c.startShapeId !== selectedShape.id && c.endShapeId !== selectedShape.id));
          setSelectedShape(null);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedShape, shapes, connectors]);

  const handleAIGenerate = async () => {
    setIsGeneratingAI(true);
    try {
      const circuit = await generateRandomCircuit();
      setShapes(circuit.shapes);
      setConnectors(circuit.connectors);
      setFileName(circuit.fileName);
      setSelectedShape(null);
      setSelectedConnector(null);
    } catch (error) {
      console.error('Failed to generate AI circuit:', error);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const deleteConnector = (id: string) => {
    setConnectors(prev => prev.filter(c => c.id !== id));
    setSelectedConnector(null);
  };

  const disconnectWire = (shapeId: string, type: 'input' | 'output', index: number) => {
    setConnectors(prev => prev.filter(c => {
      if (type === 'input') {
        return !(c.endShapeId === shapeId && c.endInputIndex === index);
      } else {
        return !(c.startShapeId === shapeId && c.startOutputIndex === index);
      }
    }));
  };

  const updateShape = (id: string, updates: Partial<Shape>) => {
    setShapes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    if (selectedShape?.id === id) {
      setSelectedShape(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-dk-darker-bg text-white font-sans">
      <Navbar 
        fileName={fileName} 
        onFileNameChange={setFileName} 
        onAction={handleAction} 
        isGeneratingAI={isGeneratingAI}
      />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
          onDragStart={handleDragStart} 
          onAddItem={handleAddItem}
          selectedShape={selectedShape}
          selectedConnector={selectedConnector}
          onUpdateShape={(updates) => selectedShape && updateShape(selectedShape.id, updates)}
          onDeleteConnector={deleteConnector}
          onDisconnectWire={disconnectWire}
          onLoadExample={handleLoadExample}
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          wireStyle={wireStyle}
          onWireStyleChange={setWireStyle}
          gridStyle={gridStyle}
          onGridStyleChange={setGridStyle}
          gridColor={gridColor}
          onGridColorChange={setGridColor}
          shapes={shapes}
          connectors={connectors}
          onHighlightPin={setHighlightedPin}
        />
        
        <main className="flex-1 flex flex-col relative overflow-hidden">
          {/* Mobile Sidebar Toggle */}
          {!isSidebarOpen && (
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="absolute top-4 left-4 z-30 p-2 bg-dk-dark-bg/80 backdrop-blur-md border border-white/10 rounded-lg shadow-xl hover:bg-dk-dark-bg transition-all md:hidden"
            >
              <Cpu className="w-6 h-6 text-yellow-500" />
            </button>
          )}
          <CircuitCanvas 
            shapes={shapes}
            connectors={connectors}
            onShapesChange={setShapes}
            onConnectorsChange={setConnectors}
            onSelectShape={setSelectedShape}
            onSelectConnector={setSelectedConnector}
            zoom={zoom}
            wireStyle={wireStyle}
            gridStyle={gridStyle}
            gridColor={gridColor}
            highlightedPin={highlightedPin}
            onHighlightPin={setHighlightedPin}
          />
          
          {/* Zoom Controls */}
          <div className="absolute bottom-6 right-6 bg-dk-dark-bg/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-4 shadow-2xl z-20">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Zoom</span>
            <input 
              type="range" 
              min="25" 
              max="200" 
              value={zoom} 
              onChange={(e) => setZoom(parseInt(e.target.value))}
              className="w-32 accent-yellow-500"
            />
            <span className="text-xs font-mono w-10 text-right">{zoom}%</span>
          </div>
        </main>
      </div>

      <TruthTableModal 
        isOpen={isTruthTableOpen} 
        onClose={() => setIsTruthTableOpen(false)} 
        data={truthTableData} 
      />
    </div>
  );
}
