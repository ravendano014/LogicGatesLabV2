import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Shape, Connector, ShapeType, Point, ConnectionPoint } from '../types';
import { SVG_TEMPLATES } from '../constants';
import { createShape } from '../lib/circuitUtils';

interface CircuitCanvasProps {
  shapes: Shape[];
  connectors: Connector[];
  onShapesChange: (shapes: Shape[]) => void;
  onConnectorsChange: (connectors: Connector[]) => void;
  onSelectShape: (shape: Shape | null) => void;
  onSelectConnector: (connector: Connector | null) => void;
  zoom: number;
  wireStyle?: 'curved' | 'orthogonal' | 'schematic';
  gridStyle?: 'dots' | 'lines' | 'none';
  gridColor?: string;
  highlightedPin: { shapeId: string, type: 'input' | 'output', index: number } | null;
  onHighlightPin: (pin: { shapeId: string, type: 'input' | 'output', index: number } | null) => void;
}

const formatValue = (value: number, unit: string) => {
  if (value === 0) return `0${unit}`;
  const absVal = Math.abs(value);
  if (absVal >= 1e6) return `${(value / 1e6).toFixed(1)}M${unit}`;
  if (absVal >= 1e3) return `${(value / 1e3).toFixed(1)}k${unit}`;
  if (absVal < 1e-6) return `${(value * 1e9).toFixed(1)}n${unit}`;
  if (absVal < 1e-3) return `${(value * 1e6).toFixed(1)}μ${unit}`;
  if (absVal < 1) return `${(value * 1e3).toFixed(1)}m${unit}`;
  return `${value.toFixed(1)}${unit}`;
};

const CircuitCanvas: React.FC<CircuitCanvasProps> = ({
  shapes,
  connectors,
  onShapesChange,
  onConnectorsChange,
  onSelectShape,
  onSelectConnector,
  zoom,
  wireStyle = 'curved',
  gridStyle = 'dots',
  gridColor = '#2a2b3d',
  highlightedPin,
  onHighlightPin
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedShapeId, setDraggedShapeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStart, setConnectionStart] = useState<{ shapeId: string, outputIndex: number } | null>(null);
  const [mousePos, setMousePos] = useState<Point>({ x: 0, y: 0 });
  const [hoveredConnectorId, setHoveredConnectorId] = useState<string | null>(null);

  const SHAPE_SIZE_SCALE = 2;
  const GRID_SIZE = 10;

  const getPinCoords = useCallback((shape: Shape, pin: ConnectionPoint) => {
    const scale = shape.scale || 1;
    let px = pin.x / SHAPE_SIZE_SCALE;
    let py = pin.y / SHAPE_SIZE_SCALE;
    px *= scale;
    py *= scale;
    if (shape.rotation) {
      const centerX = (shape.width / SHAPE_SIZE_SCALE) * scale / 2;
      const centerY = (shape.height / SHAPE_SIZE_SCALE) * scale / 2;
      const rad = (shape.rotation * Math.PI) / 180;
      const rx = Math.cos(rad) * (px - centerX) - Math.sin(rad) * (py - centerY) + centerX;
      const ry = Math.sin(rad) * (px - centerX) + Math.cos(rad) * (py - centerY) + centerY;
      return { x: shape.x + rx, y: shape.y + ry };
    }
    return { x: shape.x + px, y: shape.y + py };
  }, []);

  // Cache for loaded SVG images
  const imageCache = useRef<Record<string, HTMLImageElement>>({});

  const loadImages = useCallback(() => {
    Object.entries(SVG_TEMPLATES).forEach(([type, svg]) => {
      if (!imageCache.current[type]) {
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        imageCache.current[type] = img;
      }
    });
  }, []);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (draggedShapeId) {
          onShapesChange(shapes.filter(s => s.id !== draggedShapeId));
          onConnectorsChange(connectors.filter(c => c.startShapeId !== draggedShapeId && c.endShapeId !== draggedShapeId));
          onSelectShape(null);
          onSelectConnector(null);
          setDraggedShapeId(null);
        }
        const selectedConnector = connectors.find(c => c.isSelected);
        if (selectedConnector) {
          onConnectorsChange(connectors.filter(c => c.id !== selectedConnector.id));
          onSelectConnector(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [draggedShapeId, shapes, connectors, onShapesChange, onConnectorsChange, onSelectShape]);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Draw background
    ctx.fillStyle = gridColor;
    ctx.fillRect(0, 0, width, height);

    if (gridStyle === 'none') return;

    // Determine grid color based on background luminance
    const isLightBackground = gridColor === '#ffffff' || gridColor === '#e0f2fe';
    const gridStrokeColor = isLightBackground ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.15)';
    
    ctx.strokeStyle = gridStrokeColor;
    ctx.fillStyle = gridStrokeColor;
    
    if (gridStyle === 'dots') {
      const radioPunto = 1;
      for (let x = 0; x <= width; x += GRID_SIZE) {
        for (let y = 0; y <= height; y += GRID_SIZE) {
          ctx.beginPath();
          ctx.arc(x, y, radioPunto, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (gridStyle === 'lines') {
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= width; x += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    }
  };

  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape) => {
    ctx.save();
    
    const scale = shape.scale || 1;
    const drawWidth = shape.width / SHAPE_SIZE_SCALE;
    const drawHeight = shape.height / SHAPE_SIZE_SCALE;

    ctx.translate(shape.x, shape.y);
    ctx.scale(scale, scale);
    
    if (shape.rotation) {
      const centerX = drawWidth / 2;
      const centerY = drawHeight / 2;
      ctx.translate(centerX, centerY);
      ctx.rotate((shape.rotation * Math.PI) / 180);
      ctx.translate(-centerX, -centerY);
    }

    const img = imageCache.current[shape.type];
    if (img && shape.type !== 'Display' && shape.type !== 'Oscilloscope' && shape.type !== 'Text' && !shape.type.startsWith('IC')) {
      // Specific sizing for certain components
      let finalWidth = drawWidth;
      let finalHeight = drawHeight;
      
      if (shape.type.includes('Flip_Flop') || shape.type === 'D_Latch') {
        finalWidth = 50;
        finalHeight = 50;
      } else if (shape.type === 'PushButton' || shape.type === 'HighConstant' || shape.type === 'LowConstant') {
        finalWidth = 30;
        finalHeight = 30;
      } else if (shape.type === 'ToggleSwitch') {
        finalWidth = 40;
        finalHeight = 20;
      } else if (shape.type === 'VCC' || shape.type === 'GND') {
        finalWidth = 20;
        finalHeight = 20;
      } else if (shape.type === 'Battery' || shape.type === 'AC_Voltage_Source' || shape.type === 'DC_Voltage_Source' || shape.type.includes('Current_Source') || shape.type.includes('Voltage_Source')) {
        finalWidth = 40;
        finalHeight = 40;
      } else if (shape.type === 'Resistor' || shape.type === 'Capacitor' || shape.type === 'Inductor' || shape.type.includes('Diode') || shape.type === 'LED' || shape.type === 'Fuse' || shape.type === 'Coil') {
        finalWidth = 50;
        finalHeight = 25;
      } else if (shape.type === 'Transistor_NPN' || shape.type === 'Transistor_PNP' || shape.type.startsWith('MOSFET') || shape.type.startsWith('JFET')) {
        finalWidth = 40;
        finalHeight = 40;
      } else if (shape.type === 'Regulator' || shape.type === 'OpAmp' || shape.type.includes('Relay') || shape.type.includes('Source') || shape.type.length === 4 || shape.type === 'Comparator') {
        // Length 4 catch-all for VCCS, VCVS, etc.
        finalWidth = 60;
        finalHeight = 40;
      } else if (shape.type.startsWith('Switch_') || shape.type.startsWith('MUX_') || shape.type.includes('Adder') || shape.type.includes('Latch')) {
        finalWidth = 60;
        finalHeight = 40;
        if (shape.type === 'MUX_4to1') finalHeight = 80;
        if (shape.type === 'Adder_8bit') finalWidth = 120;
      } else if (shape.type === 'Voltmeter' || shape.type === 'Ammeter') {
        finalWidth = 40;
        finalHeight = 40;
      } else if (shape.type === 'Probe') {
        finalWidth = 30;
        finalHeight = 30;
      }
      
      ctx.drawImage(img, 0, 0, finalWidth, finalHeight);

      // LED Glow effect
      if (shape.type === 'LED' && shape.state?.isOn) {
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ef4444';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
        ctx.beginPath();
        ctx.arc(finalWidth / 2, finalHeight / 2, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw component label below the symbol for Electronics
      const electronicsTypes = [
        'Resistor', 'Capacitor', 'Inductor', 'Diode', 'LED', 'Fuse', 'Coil', 
        'Battery', 'AC_Voltage_Source', 'DC_Voltage_Source', 'Regulator', 
        'Transformer', 'Potentiometer', 'Relay', 'DC_Current_Source', 
        'AC_Current_Source', 'Step_Voltage_Source', 'Step_Current_Source', 
        'PWL_Voltage_Source', 'PWL_Current_Source', 'Zener_Diode', 
        'Schottky_Diode', 'Photodiode', 'OpAmp', 'Node_Label',
        'MOSFET_N', 'MOSFET_P', 'JFET_N', 'JFET_P',
        'VCCS', 'VCVS', 'CCCS', 'CCVS',
        'Switch_SPST', 'Switch_SPDT', 'Switch_DPST', 'Switch_DPDT',
        'Relay_SPDT', 'Relay_DPDT', 'Voltmeter', 'Ammeter', 'Probe',
        'MUX_2to1', 'MUX_4to1', 'Half_Adder', 'Full_Adder', 'Adder_4bit', 'Adder_8bit',
        'SR_Latch', 'SR_Latch_Inv', 'Comparator'
      ];
      if (electronicsTypes.includes(shape.type)) {
        ctx.font = '10px Orbitron';
        ctx.fillStyle = '#9ca3af';
        ctx.textAlign = 'center';
        ctx.fillText(shape.label || shape.type, finalWidth / 2, finalHeight + 12);

        // Draw property value
        let propertyText = '';
        if (shape.model) propertyText = shape.model;
        else if (shape.resistance !== undefined) propertyText = formatValue(shape.resistance, 'Ω');
        else if (shape.capacitance !== undefined) propertyText = formatValue(shape.capacitance, 'F');
        else if (shape.inductance !== undefined) propertyText = formatValue(shape.inductance, 'H');
        else if (shape.voltage !== undefined) propertyText = formatValue(shape.voltage, 'V');
        else if (shape.current !== undefined) propertyText = formatValue(shape.current, 'A');
        else if (shape.gain !== undefined) {
          const unit = shape.type === 'VCCS' ? '℧' : shape.type === 'CCVS' ? 'Ω' : '';
          propertyText = `${formatValue(shape.gain, unit)}`;
        }

        if (propertyText) {
          ctx.font = '8px Orbitron';
          ctx.fillStyle = '#fbbf24';
          ctx.fillText(propertyText, finalWidth / 2, -5);
        }
      }

      // Clock labels and arrows
      if (shape.type === 'Clock' || shape.type === 'Clock_ms' || shape.type === 'Clock_Hz_Adj' || shape.type === 'Clock_ms_Adj') {
        ctx.font = '8px Orbitron';
        ctx.fillStyle = '#fbbf24';
        ctx.textAlign = 'center';
        const freq = shape.frequency || 1;
        let text = '';
        if (shape.type === 'Clock' || shape.type === 'Clock_Hz_Adj') {
          text = `${freq.toFixed(1)} Hz`;
        } else {
          text = `${(1000 / freq).toFixed(0)} ms`;
        }
        ctx.fillText(text, finalWidth / 2, -5);

        if (shape.type === 'Clock_Hz_Adj' || shape.type === 'Clock_ms_Adj') {
          // Draw arrows
          ctx.fillStyle = '#9ca3af';
          // Up arrow
          ctx.beginPath();
          ctx.moveTo(finalWidth + 5, 5);
          ctx.lineTo(finalWidth + 15, 5);
          ctx.lineTo(finalWidth + 10, 0);
          ctx.fill();
          // Down arrow
          ctx.beginPath();
          ctx.moveTo(finalWidth + 5, 15);
          ctx.lineTo(finalWidth + 15, 15);
          ctx.lineTo(finalWidth + 10, 20);
          ctx.fill();
        }
      }
    }

    // Custom Rendering for specific components
    if (shape.type === 'Text') {
      ctx.font = shape.font || '16px Orbitron';
      ctx.fillStyle = shape.color || '#e5e7eb';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      
      const lines = shape.label.split('\n');
      const lineHeight = parseInt(ctx.font) || 20;
      lines.forEach((line, i) => {
        ctx.fillText(line, 0, i * lineHeight);
      });
    } else if ((shape.type as string) === 'PCB_Board') {
      ctx.fillStyle = '#166534'; // dark green
      ctx.strokeStyle = '#15803d'; // lighter green
      ctx.lineWidth = 4;
      // Rounded rectangle
      const radius = 10;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(drawWidth - radius, 0);
      ctx.quadraticCurveTo(drawWidth, 0, drawWidth, radius);
      ctx.lineTo(drawWidth, drawHeight - radius);
      ctx.quadraticCurveTo(drawWidth, drawHeight, drawWidth - radius, drawHeight);
      ctx.lineTo(radius, drawHeight);
      ctx.quadraticCurveTo(0, drawHeight, 0, drawHeight - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Silk screen lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(5, 5, drawWidth - 10, drawHeight - 10);
      
      // Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = 'bold 12px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(shape.label, drawWidth / 2, drawHeight - 15);
    } else if (shape.type === 'OutPutL') {
      const isOn = shape.inputs[0]?.value === 1 || shape.inputs[0]?.value === '1';
      ctx.fillStyle = shape.color || (isOn ? '#22c55e' : '#3b82f6');
      ctx.beginPath();
      ctx.arc(25, 10, 8, 0, Math.PI * 2);
      ctx.fill();
      // Glow effect
      if (isOn) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = ctx.fillStyle as string;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } else if (shape.type === 'LED_SMD') {
      const isOn = shape.inputs[0]?.value === 1 || shape.inputs[0]?.value === '1';
      ctx.fillStyle = isOn ? (shape.onColor || '#eab308') : (shape.offColor || '#374151');
      ctx.fillRect(5, 5, 10, 10);
      if (isOn) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = ctx.fillStyle as string;
        ctx.strokeRect(5, 5, 10, 10);
        ctx.shadowBlur = 0;
      }
    } else if (shape.type === 'Display') {
      const segments = [
        [[1, 1], [2, 0], [8, 0], [9, 1], [8, 2], [2, 2]], // a
        [[9, 1], [10, 2], [10, 8], [9, 9], [8, 8], [8, 2]], // b
        [[9, 9], [10, 10], [10, 16], [9, 17], [8, 16], [8, 10]], // c
        [[9, 17], [8, 18], [2, 18], [1, 17], [2, 16], [8, 16]], // d
        [[1, 17], [0, 16], [0, 10], [1, 9], [2, 10], [2, 16]], // e
        [[1, 9], [0, 8], [0, 2], [1, 1], [2, 2], [2, 8]], // f
        [[1, 9], [2, 8], [8, 8], [9, 9], [8, 10], [2, 10]] // g
      ];
      const size = 4;
      const offsetX = 15;
      const offsetY = 10;
      
      segments.forEach((vertices, i) => {
        const isActive = shape.inputs[i]?.value === 1 || shape.inputs[i]?.value === '1';
        ctx.fillStyle = isActive ? '#ef4444' : '#374151'; // red-500 : gray-700
        ctx.beginPath();
        ctx.moveTo(offsetX + vertices[0][0] * size, offsetY + vertices[0][1] * size);
        for (let j = 1; j < vertices.length; j++) {
          ctx.lineTo(offsetX + vertices[j][0] * size, offsetY + vertices[j][1] * size);
        }
        ctx.closePath();
        ctx.fill();
      });
    } else if (shape.type === 'DisplayBCD') {
      const segments = [
        [[1, 1], [2, 0], [8, 0], [9, 1], [8, 2], [2, 2]], // a
        [[9, 1], [10, 2], [10, 8], [9, 9], [8, 8], [8, 2]], // b
        [[9, 9], [10, 10], [10, 16], [9, 17], [8, 16], [8, 10]], // c
        [[9, 17], [8, 18], [2, 18], [1, 17], [2, 16], [8, 16]], // d
        [[1, 17], [0, 16], [0, 10], [1, 9], [2, 10], [2, 16]], // e
        [[1, 9], [0, 8], [0, 2], [1, 1], [2, 2], [2, 8]], // f
        [[1, 9], [2, 8], [8, 8], [9, 9], [8, 10], [2, 10]] // g
      ];
      const size = 4;
      const offsetX = 15;
      const offsetY = 10;
      
      segments.forEach((vertices, i) => {
        const isActive = shape.state?.segments?.[i] === 1;
        ctx.fillStyle = isActive ? '#ef4444' : '#374151';
        ctx.beginPath();
        ctx.moveTo(offsetX + vertices[0][0] * size, offsetY + vertices[0][1] * size);
        for (let j = 1; j < vertices.length; j++) {
          ctx.lineTo(offsetX + vertices[j][0] * size, offsetY + vertices[j][1] * size);
        }
        ctx.closePath();
        ctx.fill();
      });
      
      // Label for BCD
      ctx.fillStyle = '#9ca3af';
      ctx.font = '8px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText('4-BIT BCD', drawWidth / 4, drawHeight / 2 - 10);
    } else if (shape.type === 'Oscilloscope') {
      // Body
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, drawWidth, drawHeight);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, drawWidth, drawHeight);
      
      // Grid
      ctx.strokeStyle = '#1e293b';
      ctx.setLineDash([2, 2]);
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (drawHeight / 4) * i);
        ctx.lineTo(drawWidth, (drawHeight / 4) * i);
        ctx.stroke();
      }
      for (let i = 1; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo((drawWidth / 8) * i, 0);
        ctx.lineTo((drawWidth / 8) * i, drawHeight);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      
      // Waves
      const history = shape.state?.history || [];
      if (history.some((h: any) => h.length > 1)) {
        const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];
        const step = drawWidth / 100;
        const channelHeight = drawHeight / 4;
        
        for (let ch = 0; ch < 4; ch++) {
          const chHistory = history[ch] || [];
          if (chHistory.length < 2) continue;

          ctx.strokeStyle = colors[ch];
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          
          chHistory.forEach((val: number, i: number) => {
            const x = i * step;
            // Normalize val for display. Assume 0-5V range for now.
            const normalizedVal = Math.min(Math.max(val / 5, 0), 1);
            const y = (ch + 1) * channelHeight - (normalizedVal * channelHeight * 0.8 + channelHeight * 0.1);
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
        }
      }
      ctx.lineWidth = 1;
    } else if (shape.type === 'Voltmeter' || shape.type === 'Ammeter' || shape.type === 'Probe') {
      // Meter display
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, drawWidth, drawHeight);
      ctx.strokeStyle = '#3b82f6';
      ctx.strokeRect(0, 0, drawWidth, drawHeight);
      
      const val = shape.state !== undefined ? shape.state : 0;
      const unit = shape.type === 'Voltmeter' ? 'V' : shape.type === 'Ammeter' ? 'A' : '';
      const text = typeof val === 'number' ? formatValue(val, unit) : (val ? 'HIGH' : 'LOW');
      
      ctx.fillStyle = '#fbbf24';
      ctx.font = '10px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(text, drawWidth / 2, drawHeight / 2 + 4);
    } else if (shape.type === 'Display4Digit') {
      // Body
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, drawWidth, drawHeight);
      ctx.strokeStyle = '#334155';
      ctx.strokeRect(0, 0, drawWidth, drawHeight);
      
      const segments = [
        [[1, 1], [2, 0], [8, 0], [9, 1], [8, 2], [2, 2]], // a
        [[9, 1], [10, 2], [10, 8], [9, 9], [8, 8], [8, 2]], // b
        [[9, 9], [10, 10], [10, 16], [9, 17], [8, 16], [8, 10]], // c
        [[9, 17], [8, 18], [2, 18], [1, 17], [2, 16], [8, 16]], // d
        [[1, 17], [0, 16], [0, 10], [1, 9], [2, 10], [2, 16]], // e
        [[1, 9], [0, 8], [0, 2], [1, 1], [2, 2], [2, 8]], // f
        [[1, 9], [2, 8], [8, 8], [9, 9], [8, 10], [2, 10]] // g
      ];
      const segSize = 2.2;
      
      // 4 Digits
      for (let d = 0; d < 4; d++) {
        const dx = 10 + d * (drawWidth / 4 - 2);
        const dy = 15;
        const dWidth = (drawWidth / 4) - 15;
        const dHeight = drawHeight - 40;
        
        // Digit background
        ctx.fillStyle = '#020617';
        ctx.fillRect(dx, dy, dWidth, dHeight);
        
        // Digit selector (active high)
        const digitActive = shape.inputs[8 + d]?.value === 1 || shape.inputs[8 + d]?.value === '1';
        
        segments.forEach((vertices, i) => {
          const isActive = (digitActive && (shape.inputs[i]?.value === 1 || shape.inputs[i]?.value === '1')) || 
                         (shape.state?.digitSegments?.[d]?.[i] === 1);
          ctx.fillStyle = isActive ? '#ef4444' : '#1e293b';
          ctx.shadowBlur = isActive ? 10 : 0;
          ctx.shadowColor = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(dx + 5 + vertices[0][0] * segSize, dy + 5 + vertices[0][1] * segSize);
          for (let j = 1; j < vertices.length; j++) {
            ctx.lineTo(dx + 5 + vertices[j][0] * segSize, dy + 5 + vertices[j][1] * segSize);
          }
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;
        });
        
        // Decimal point
        const dpActive = (digitActive && (shape.inputs[7]?.value === 1 || shape.inputs[7]?.value === '1')) ||
                        (shape.state?.digitSegments?.[d]?.[7] === 1);
        ctx.fillStyle = dpActive ? '#ef4444' : '#1e293b';
        ctx.beginPath();
        ctx.arc(dx + dWidth - 5, dy + dHeight - 5, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '8px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText('4-DIGIT MULTIPLEXED', drawWidth / 2, drawHeight - 8);
    } else if (shape.type.startsWith('IC') || shape.type.startsWith('LM') || shape.type === 'ATmega328P' || shape.type === 'Opto4N35') {
      // IC Body
      ctx.fillStyle = '#111827';
      ctx.fillRect(10, 0, drawWidth - 20, drawHeight);
      ctx.strokeStyle = '#4b5563';
      ctx.strokeRect(10, 0, drawWidth - 20, drawHeight);
      
      // Notch
      ctx.beginPath();
      ctx.arc(10, drawHeight / 2, 6, -Math.PI/2, Math.PI/2);
      ctx.fillStyle = '#1f2937';
      ctx.fill();
      
      // Pin 1 indicator dot
      ctx.beginPath();
      ctx.arc(20, drawHeight - 15, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#374151';
      ctx.fill();
      
      // Pins
      ctx.fillStyle = '#9ca3af';
      const pinWidth = 8;
      const pinHeight = 4;
      
      const drawPin = (pin: ConnectionPoint, isOutput: boolean) => {
        const px = pin.x / SHAPE_SIZE_SCALE;
        const py = pin.y / SHAPE_SIZE_SCALE;
        
        if (pin.y === 0) {
          ctx.fillRect(px - pinHeight/2, py - pinWidth, pinHeight, pinWidth);
        } else if (pin.y === shape.height) {
          ctx.fillRect(px - pinHeight/2, py, pinHeight, pinWidth);
        } else if (pin.x === 0) {
          ctx.fillRect(px - pinWidth, py - pinHeight/2, pinWidth, pinHeight);
        } else if (pin.x === shape.width) {
          ctx.fillRect(px, py - pinHeight/2, pinWidth, pinHeight);
        } else {
          if (isOutput) {
            ctx.fillRect(drawWidth - pinWidth - 2, py - pinHeight/2, pinWidth, pinHeight);
          } else {
            ctx.fillRect(2, py - pinHeight/2, pinWidth, pinHeight);
          }
        }
      };

      (shape.inputs || []).forEach(pin => drawPin(pin, false));
      (shape.outputs || []).forEach(pin => drawPin(pin, true));

      // Label
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 9px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(shape.label || shape.type, drawWidth / 2, drawHeight / 2 + 5);
    } else if (shape.type === 'Buzzer') {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(drawWidth / 2, drawHeight / 2, drawWidth / 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4b5563';
      ctx.stroke();
      
      const isActive = shape.inputs[0]?.value === 1 || shape.inputs[0]?.value === '1';
      if (isActive) {
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(drawWidth / 2, drawHeight / 2, drawWidth / 2.5 + 5 + i * 5, -Math.PI/4, Math.PI/4);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
      }
    } else if (shape.type === 'Motor') {
      ctx.fillStyle = '#334155';
      ctx.fillRect(10, 10, drawWidth - 20, drawHeight - 20);
      
      ctx.save();
      ctx.translate(drawWidth / 2, drawHeight / 2);
      ctx.rotate(((shape.state?.rotation || 0) * Math.PI) / 180);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-2, -drawHeight/2 + 5, 4, drawHeight - 10);
      ctx.fillRect(-drawWidth/2 + 5, -2, drawWidth - 10, 4);
      ctx.restore();
    } else if (shape.type === 'RGB_LED') {
      ctx.fillStyle = shape.color || '#374151';
      ctx.beginPath();
      ctx.arc(drawWidth / 2, drawHeight / 2, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    } else if (shape.type === 'Arduino_UNO_R3') {
      // PCB Body
      ctx.fillStyle = '#1e40af';
      ctx.fillRect(0, 0, drawWidth, drawHeight);
      ctx.strokeStyle = '#3b82f6';
      ctx.strokeRect(0, 0, drawWidth, drawHeight);
      
      // USB Connector
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-5, 10, 20, 30);
      
      // Power Jack
      ctx.fillStyle = '#000000';
      ctx.fillRect(-5, drawHeight - 40, 25, 30);
      
      // ATmega328P Chip
      ctx.fillStyle = '#111827';
      ctx.fillRect(60, 40, 80, 20);
      ctx.strokeStyle = '#4b5563';
      ctx.strokeRect(60, 40, 80, 20);
      
      // Headers
      ctx.fillStyle = '#000000';
      ctx.fillRect(20, 2, drawWidth - 40, 10); // Digital
      ctx.fillRect(20, drawHeight - 12, drawWidth - 40, 10); // Analog/Power
      
      // "L" LED (Pin 13)
      const blink = shape.state?.blink === 1;
      ctx.fillStyle = blink ? '#fbbf24' : '#4b5563';
      ctx.fillRect(drawWidth - 30, 30, 8, 5);
      ctx.fillStyle = '#ffffff';
      ctx.font = '6px Inter';
      ctx.fillText('L', drawWidth - 20, 35);
      
      // Label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText('ARDUINO UNO R3', drawWidth / 2, drawHeight / 2 + 20);
    } else if (shape.type === 'OLED_Display') {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, drawWidth, drawHeight);
      ctx.strokeStyle = '#3b82f6';
      ctx.strokeRect(0, 0, drawWidth, drawHeight);
      
      ctx.fillStyle = '#3b82f6';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(shape.state?.text || 'OLED', drawWidth / 2, drawHeight / 2 + 4);
    } else if ((shape.type as string) === 'PCB_Board') {
      ctx.fillStyle = '#166534'; // dark green
      ctx.strokeStyle = '#15803d'; // lighter green
      ctx.lineWidth = 4;
      // Rounded rectangle
      const radius = 10;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(drawWidth - radius, 0);
      ctx.quadraticCurveTo(drawWidth, 0, drawWidth, radius);
      ctx.lineTo(drawWidth, drawHeight - radius);
      ctx.quadraticCurveTo(drawWidth, drawHeight, drawWidth - radius, drawHeight);
      ctx.lineTo(radius, drawHeight);
      ctx.quadraticCurveTo(0, drawHeight, 0, drawHeight - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Silk screen lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(5, 5, drawWidth - 10, drawHeight - 10);
      
      // Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = 'bold 12px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(shape.label, drawWidth / 2, drawHeight - 15);
    }

    // Draw connection points (in local coordinate system)
    ctx.fillStyle = shape.color || 'gray';
    
    (shape.outputs || []).forEach((output, idx) => {
      const isHighlighted = highlightedPin?.shapeId === shape.id && highlightedPin?.type === 'output' && highlightedPin?.index === idx;
      ctx.beginPath();
      ctx.arc(output.x / SHAPE_SIZE_SCALE, output.y / SHAPE_SIZE_SCALE, isHighlighted ? 6 : 3, 0, Math.PI * 2);
      if (isHighlighted) {
        ctx.fillStyle = '#fbbf24'; // Yellow highlight for pins
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#fbbf24';
      } else {
        ctx.fillStyle = shape.color || 'gray';
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    (shape.inputs || []).forEach((input, idx) => {
      const isHighlighted = highlightedPin?.shapeId === shape.id && highlightedPin?.type === 'input' && highlightedPin?.index === idx;
      ctx.beginPath();
      ctx.arc(input.x / SHAPE_SIZE_SCALE, input.y / SHAPE_SIZE_SCALE, isHighlighted ? 6 : 3, 0, Math.PI * 2);
      if (isHighlighted) {
        ctx.fillStyle = '#fbbf24'; // Yellow highlight for pins
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#fbbf24';
      } else {
        ctx.fillStyle = shape.color || 'gray';
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Draw label for non-Text components (if not already drawn)
    const electronicsTypes = ['Resistor', 'Capacitor', 'Inductor', 'Diode', 'LED', 'Fuse', 'Coil', 'Battery', 'AC_Voltage_Source', 'Regulator', 'Transformer', 'Potentiometer', 'Relay'];
    const labelAlreadyDrawn = electronicsTypes.includes(shape.type) || shape.type === 'DisplayBCD' || shape.type === 'Display4Digit' || shape.type === 'Arduino_UNO_R3' || (shape.type as string) === 'PCB_Board';
    if (shape.type !== 'Text' && !labelAlreadyDrawn) {
      ctx.font = '10px Orbitron';
      ctx.fillStyle = '#9ca3af';
      ctx.textAlign = 'center';
      ctx.fillText(shape.label, drawWidth / 2, drawHeight + 12);
    }

    ctx.restore();
  };

  const drawConnector = (ctx: CanvasRenderingContext2D, connector: Connector) => {
    const startShape = shapes.find(s => s.id === connector.startShapeId);
    const endShape = shapes.find(s => s.id === connector.endShapeId);
    if (!startShape || !endShape) return;

    const startOutput = startShape.outputs[connector.startOutputIndex];
    const endInput = endShape.inputs[connector.endInputIndex];
    if (!startOutput || !endInput) return;

    const startCoords = getPinCoords(startShape, startOutput);
    const endCoords = getPinCoords(endShape, endInput);
    const startX = startCoords.x;
    const startY = startCoords.y;
    const endX = endCoords.x;
    const endY = endCoords.y;

    const isActive = startShape.outputs[connector.startOutputIndex].value === 1 || startShape.outputs[connector.startOutputIndex].value === '1';

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    
    if (wireStyle === 'curved') {
      // Bezier curve for connector
      const cp1x = startX + 50;
      const cp2x = endX - 50;
      ctx.bezierCurveTo(cp1x, startY, cp2x, endY, endX, endY);
    } else if (wireStyle === 'orthogonal') {
      // Orthogonal (Manhattan) path
      const midX = (startX + endX) / 2;
      ctx.lineTo(midX, startY);
      ctx.lineTo(midX, endY);
      ctx.lineTo(endX, endY);
    } else if (wireStyle === 'schematic') {
      // Schematic style with jumps and joints
      const midX = (startX + endX) / 2;
      
      // Horizontal segment 1: startX to midX at startY
      ctx.lineTo(midX, startY);
      
      // Vertical segment: midX, startY to midX, endY
      // Detect crossings with other wires to draw jumps
      const drawVerticalWithJumps = (x: number, y1: number, y2: number) => {
        const minY = Math.min(y1, y2);
        const maxY = Math.max(y1, y2);
        const jumpRadius = 6;
        
        // Find all horizontal segments from other connectors that cross this vertical line
        const crossings: number[] = [];
        connectors.forEach(other => {
          if (other.id === connector.id) return;
          const sS = shapes.find(s => s.id === other.startShapeId);
          const eS = shapes.find(s => s.id === other.endShapeId);
          if (!sS || !eS) return;
          const sO = sS.outputs[other.startOutputIndex];
          const eI = eS.inputs[other.endInputIndex];
          if (!sO || !eI) return;
          
          const osCoords = getPinCoords(sS, sO);
          const oeCoords = getPinCoords(eS, eI);
          const osX = osCoords.x;
          const osY = osCoords.y;
          const oeX = oeCoords.x;
          const oeY = oeCoords.y;
          const omX = (osX + oeX) / 2;
          
          // Horizontal segments of the other wire:
          // 1. (osX, osY) to (omX, osY)
          // 2. (omX, oeY) to (oeX, oeY)
          
          if (osY > minY + jumpRadius && osY < maxY - jumpRadius) {
            if ((osX < x && omX > x) || (osX > x && omX < x)) {
              crossings.push(osY);
            }
          }
          if (oeY > minY + jumpRadius && oeY < maxY - jumpRadius) {
            if ((omX < x && oeX > x) || (omX > x && oeX < x)) {
              crossings.push(oeY);
            }
          }
        });
        
        // Sort crossings to draw them in order
        crossings.sort((a, b) => y1 < y2 ? a - b : b - a);
        
        let currentY = y1;
        crossings.forEach(cy => {
          ctx.lineTo(x, cy - (y1 < y2 ? jumpRadius : -jumpRadius));
          ctx.arc(x, cy, jumpRadius, y1 < y2 ? -Math.PI/2 : Math.PI/2, y1 < y2 ? Math.PI/2 : -Math.PI/2, y1 > y2);
          currentY = cy + (y1 < y2 ? jumpRadius : -jumpRadius);
        });
        ctx.lineTo(x, y2);
      };

      drawVerticalWithJumps(midX, startY, endY);
      
      // Horizontal segment 2: midX to endX at endY
      ctx.lineTo(endX, endY);
    }
    
    if (isActive) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#fbbf24';
      ctx.strokeStyle = '#fbbf24';
    } else if (connector.isSelected) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#ef4444';
      ctx.strokeStyle = '#ef4444'; // Red for selected
    } else if (connector.id === hoveredConnectorId) {
      ctx.shadowBlur = 5;
      ctx.shadowColor = '#3b82f6';
      ctx.strokeStyle = '#3b82f6'; // Blue for hover
    } else {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#4b5563';
    }
    
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.stroke();
    ctx.shadowBlur = 0; // Reset for next draw
  };

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid(ctx, canvas.width, canvas.height);

    connectors.forEach(c => drawConnector(ctx, c));

    // Draw joints for schematic style
    if (wireStyle === 'schematic') {
      const branchPoints: Record<string, { x: number, y: number, active: boolean }[]> = {};
      
      connectors.forEach(c => {
        const startShape = shapes.find(s => s.id === c.startShapeId);
        if (!startShape) return;
        const startOutput = startShape.outputs[c.startOutputIndex];
        if (!startOutput) return;
        
        const startX = startShape.x + startOutput.x / SHAPE_SIZE_SCALE;
        const startY = startShape.y + startOutput.y / SHAPE_SIZE_SCALE;
        const endShape = shapes.find(s => s.id === c.endShapeId);
        if (!endShape) return;
        const endInput = endShape.inputs[c.endInputIndex];
        if (!endInput) return;
        
        const endX = endShape.x + endInput.x / SHAPE_SIZE_SCALE;
        const midX = (startX + endX) / 2;
        const isActive = startOutput.value === 1 || startOutput.value === '1';
        
        const key = `${c.startShapeId}_${c.startOutputIndex}`;
        if (!branchPoints[key]) branchPoints[key] = [];
        
        // Potential joint at output pin
        branchPoints[key].push({ x: startX, y: startY, active: isActive });
        // Potential joint at first corner
        branchPoints[key].push({ x: midX, y: startY, active: isActive });
      });

      Object.values(branchPoints).forEach(points => {
        if (!Array.isArray(points)) return;
        // Count occurrences of each point
        const counts: Record<string, { count: number, active: boolean }> = {};
        points.forEach(p => {
          const k = `${Math.round(p.x)},${Math.round(p.y)}`;
          if (!counts[k]) counts[k] = { count: 0, active: p.active };
          counts[k].count++;
        });
        
        Object.entries(counts).forEach(([k, info]) => {
          if (info.count > 1) {
            const [x, y] = k.split(',').map(Number);
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = info.active ? '#fbbf24' : '#4b5563';
            ctx.fill();
          }
        });
      });
    }

    shapes.forEach(s => drawShape(ctx, s));

    // Draw active connection line
    if (isConnecting && connectionStart) {
      const startShape = shapes.find(s => s.id === connectionStart.shapeId);
      if (startShape) {
        const startOutput = startShape.outputs[connectionStart.outputIndex];
        if (!startOutput) return;
        const coords = getPinCoords(startShape, startOutput);
        const startX = coords.x;
        const startY = coords.y;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(mousePos.x, mousePos.y);
        ctx.strokeStyle = '#fbbf24';
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }, [shapes, connectors, isConnecting, connectionStart, mousePos, hoveredConnectorId]);

  useEffect(() => {
    render();
  }, [render]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / (zoom / 100);
    const y = (e.clientY - rect.top) / (zoom / 100);

    // Check for connection points
    for (const shape of shapes) {
      // Outputs
      for (let i = 0; i < shape.outputs.length; i++) {
        const coords = getPinCoords(shape, shape.outputs[i]);
        if (Math.hypot(x - coords.x, y - coords.y) < 10) {
          setIsConnecting(true);
          setConnectionStart({ shapeId: shape.id, outputIndex: i });
          onHighlightPin({ shapeId: shape.id, type: 'output', index: i });
          return;
        }
      }
    }

    // Check for shapes
    for (const shape of shapes) {
      const scale = shape.scale || 1;
      if (x >= shape.x && x <= shape.x + (shape.width / SHAPE_SIZE_SCALE) * scale &&
          y >= shape.y && y <= shape.y + (shape.height / SHAPE_SIZE_SCALE) * scale) {
        
        // Check for adjustable clock arrows
        if (shape.type === 'Clock_Hz_Adj' || shape.type === 'Clock_ms_Adj') {
          const finalWidth = (shape.width / SHAPE_SIZE_SCALE); // scale is applied via ctx.scale in draw, but here we are in canvas coords
          // Wait, the hit detection here is in canvas coords.
          // shape.x and shape.y are in canvas coords.
          // (shape.width / SHAPE_SIZE_SCALE) * scale is the actual width on canvas.
          
          const actualWidth = (shape.width / SHAPE_SIZE_SCALE) * scale;
          const arrowX = shape.x + actualWidth - (20 * scale); // The arrows are drawn at finalWidth + 5 to + 15
          // Wait, in drawShape I used finalWidth + 5.
          // If width is 120, finalWidth is 60. Arrows at 65-75.
          // So arrowX is around shape.x + 65*scale to 75*scale.
          
          const upArrowY = shape.y + 2.5 * scale;
          const downArrowY = shape.y + 17.5 * scale;
          const arrowCenterX = shape.x + (actualWidth * (60/60)) + 10 * scale; 
          // Let's be more precise. In drawShape:
          // finalWidth = shape.width / 2 (which is 60 if width is 120)
          // Arrows at finalWidth + 10.
          const fWidth = (shape.width / SHAPE_SIZE_SCALE);
          const aX = shape.x + (fWidth + 10) * scale;
          const aUpY = shape.y + 2.5 * scale;
          const aDownY = shape.y + 17.5 * scale;

          if (Math.hypot(x - aX, y - aUpY) < 15 * scale) {
            let nextFreq = shape.frequency || 1;
            if (shape.type === 'Clock_Hz_Adj') {
              nextFreq += 1;
            } else {
              const currentMs = 1000 / nextFreq;
              const nextMs = currentMs + 100;
              nextFreq = 1000 / nextMs;
            }
            onShapesChange(shapes.map(s => s.id === shape.id ? { ...s, frequency: nextFreq } : s));
            return;
          }
          if (Math.hypot(x - aX, y - aDownY) < 15 * scale) {
            let nextFreq = shape.frequency || 1;
            if (shape.type === 'Clock_Hz_Adj') {
              nextFreq = Math.max(0.1, nextFreq - 1);
            } else {
              const currentMs = 1000 / nextFreq;
              const nextMs = Math.max(10, currentMs - 100);
              nextFreq = 1000 / nextMs;
            }
            onShapesChange(shapes.map(s => s.id === shape.id ? { ...s, frequency: nextFreq } : s));
            return;
          }
        }

        if (shape.type === 'PushButton') {
          onShapesChange(shapes.map(s => s.id === shape.id ? { ...s, isPressed: true } : s));
        }

        setIsDragging(true);
        setDraggedShapeId(shape.id);
        setDragOffset({ x: x - shape.x, y: y - shape.y });
        onSelectShape(shape);
        return;
      }
    }

    // Check for connectors
    for (const connector of connectors) {
      const startShape = shapes.find(s => s.id === connector.startShapeId);
      const endShape = shapes.find(s => s.id === connector.endShapeId);
      if (startShape && endShape) {
        const startOutput = startShape.outputs[connector.startOutputIndex];
        const endInput = endShape.inputs[connector.endInputIndex];
        if (!startOutput || !endInput) continue;

        const startCoords = getPinCoords(startShape, startOutput);
        const endCoords = getPinCoords(endShape, endInput);
        const startX = startCoords.x;
        const startY = startCoords.y;
        const endX = endCoords.x;
        const endY = endCoords.y;
        
        // Simple distance to line check (midpoint)
        const midX = (startX + endX) / 2;
        const midY = (startY + endY) / 2;
        if (Math.hypot(x - midX, y - midY) < 15) {
          onConnectorsChange(connectors.map(c => ({ ...c, isSelected: c.id === connector.id })));
          onSelectConnector(connector);
          onSelectShape(null);
          return;
        }
      }
    }

    onSelectShape(null);
    onSelectConnector(null);
    onConnectorsChange(connectors.map(c => ({ ...c, isSelected: false })));
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / (zoom / 100);
    const y = (e.clientY - rect.top) / (zoom / 100);
    setMousePos({ x, y });

    // Hover detection for connectors
    let foundHover = null;
    for (const connector of connectors) {
      const startShape = shapes.find(s => s.id === connector.startShapeId);
      const endShape = shapes.find(s => s.id === connector.endShapeId);
      if (startShape && endShape) {
        const startOutput = startShape.outputs[connector.startOutputIndex];
        const endInput = endShape.inputs[connector.endInputIndex];
        if (startOutput && endInput) {
          const startCoords = getPinCoords(startShape, startOutput);
          const endCoords = getPinCoords(endShape, endInput);
          const startX = startCoords.x;
          const startY = startCoords.y;
          const endX = endCoords.x;
          const endY = endCoords.y;
          const midX = (startX + endX) / 2;
          const midY = (startY + endY) / 2;
          if (Math.hypot(x - midX, y - midY) < 15) {
            foundHover = connector.id;
            break;
          }
        }
      }
    }
    setHoveredConnectorId(foundHover);

    if (isDragging && draggedShapeId) {
      const newShapes = shapes.map(s => {
        if (s.id === draggedShapeId) {
          return { ...s, x: x - dragOffset.x, y: y - dragOffset.y };
        }
        return s;
      });
      onShapesChange(newShapes);
    }

    // Proximity detection for pins during connection
    if (isConnecting) {
      let closestPin = null;
      let minDistance = 30; // Max distance to trigger highlight

      for (const shape of shapes) {
        // Check inputs (as we usually connect output -> input)
        for (let i = 0; i < shape.inputs.length; i++) {
          const coords = getPinCoords(shape, shape.inputs[i]);
          const dist = Math.hypot(x - coords.x, y - coords.y);
          if (dist < minDistance) {
            minDistance = dist;
            closestPin = { shapeId: shape.id, type: 'input' as const, index: i };
          }
        }
        // Also check outputs (in case user wants to connect to another output - though less common)
        for (let i = 0; i < shape.outputs.length; i++) {
          const coords = getPinCoords(shape, shape.outputs[i]);
          const dist = Math.hypot(x - coords.x, y - coords.y);
          if (dist < minDistance) {
            minDistance = dist;
            closestPin = { shapeId: shape.id, type: 'output' as const, index: i };
          }
        }
      }
      onHighlightPin(closestPin);
    } else {
      // Clear highlight if not connecting
      if (highlightedPin) onHighlightPin(null);
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (isDragging && draggedShapeId) {
      const shape = shapes.find(s => s.id === draggedShapeId);
      if (shape) {
        if (shape.type === 'PushButton') {
          onShapesChange(shapes.map(s => s.id === draggedShapeId ? { ...s, isPressed: false } : s));
        }

        // Auto-connect logic: check if dropped on another shape
        const targetShape = shapes.find(s => {
          if (s.id === shape.id) return false;
          const scale = s.scale || 1;
          const sWidth = (s.width / SHAPE_SIZE_SCALE) * scale;
          const sHeight = (s.height / SHAPE_SIZE_SCALE) * scale;
          
          const shapeScale = shape.scale || 1;
          const shapeWidth = (shape.width / SHAPE_SIZE_SCALE) * shapeScale;
          const shapeHeight = (shape.height / SHAPE_SIZE_SCALE) * shapeScale;

          const centerX = shape.x + shapeWidth / 2;
          const centerY = shape.y + shapeHeight / 2;
          
          return centerX >= s.x && centerX <= s.x + sWidth &&
                 centerY >= s.y && centerY <= s.y + sHeight;
        });

        if (targetShape) {
          const newConnectors: Connector[] = [];
          // Case 1: Dragged shape is source, target is destination
          if (shape.outputs.length > 0 && targetShape.inputs.length > 0 && shape.outputs.length === targetShape.inputs.length) {
            for (let i = 0; i < shape.outputs.length; i++) {
              const exists = connectors.some(c => 
                c.startShapeId === shape.id && c.endShapeId === targetShape.id && 
                c.startOutputIndex === i && c.endInputIndex === i
              );
              if (!exists) {
                newConnectors.push({
                  id: Math.random().toString(36).substr(2, 9),
                  startShapeId: shape.id,
                  endShapeId: targetShape.id,
                  startOutputIndex: i,
                  endInputIndex: i
                });
              }
            }
          }
          // Case 2: Dragged shape is destination, target is source
          else if (shape.inputs.length > 0 && targetShape.outputs.length > 0 && shape.inputs.length === targetShape.outputs.length) {
            for (let i = 0; i < shape.inputs.length; i++) {
              const exists = connectors.some(c => 
                c.startShapeId === targetShape.id && c.endShapeId === shape.id && 
                c.startOutputIndex === i && c.endInputIndex === i
              );
              if (!exists) {
                newConnectors.push({
                  id: Math.random().toString(36).substr(2, 9),
                  startShapeId: targetShape.id,
                  endShapeId: shape.id,
                  startOutputIndex: i,
                  endInputIndex: i
                });
              }
            }
          }
          if (newConnectors.length > 0) {
            onConnectorsChange([...connectors, ...newConnectors]);
          }
        }
      }
    }

    if (isConnecting && connectionStart) {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / (zoom / 100);
      const y = (e.clientY - rect.top) / (zoom / 100);

      for (const shape of shapes) {
        for (let i = 0; i < shape.inputs.length; i++) {
          const coords = getPinCoords(shape, shape.inputs[i]);
          if (Math.hypot(x - coords.x, y - coords.y) < 10) {
            const newConnector: Connector = {
              id: Math.random().toString(36).substr(2, 9),
              startShapeId: connectionStart.shapeId,
              endShapeId: shape.id,
              startOutputIndex: connectionStart.outputIndex,
              endInputIndex: i
            };
            onConnectorsChange([...connectors, newConnector]);
            break;
          }
        }
      }
    }

    setIsDragging(false);
    setDraggedShapeId(null);
    setIsConnecting(false);
    setConnectionStart(null);
    onHighlightPin(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('shapeType') as ShapeType;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / (zoom / 100);
    const y = (e.clientY - rect.top) / (zoom / 100);

    const newShape = createShape(type, x, y);
    
    // Auto-connect logic for drop
    const targetShape = shapes.find(s => {
      const scale = s.scale || 1;
      const sWidth = (s.width / SHAPE_SIZE_SCALE) * scale;
      const sHeight = (s.height / SHAPE_SIZE_SCALE) * scale;
      return x >= s.x && x <= s.x + sWidth &&
             y >= s.y && y <= s.y + sHeight;
    });

    let updatedConnectors = [...connectors];
    if (targetShape) {
      if (newShape.outputs.length > 0 && targetShape.inputs.length > 0 && newShape.outputs.length === targetShape.inputs.length) {
        for (let i = 0; i < newShape.outputs.length; i++) {
          updatedConnectors.push({
            id: Math.random().toString(36).substr(2, 9),
            startShapeId: newShape.id,
            endShapeId: targetShape.id,
            startOutputIndex: i,
            endInputIndex: i
          });
        }
        onConnectorsChange(updatedConnectors);
      } else if (newShape.inputs.length > 0 && targetShape.outputs.length > 0 && newShape.inputs.length === targetShape.outputs.length) {
        for (let i = 0; i < newShape.inputs.length; i++) {
          updatedConnectors.push({
            id: Math.random().toString(36).substr(2, 9),
            startShapeId: targetShape.id,
            endShapeId: newShape.id,
            startOutputIndex: i,
            endInputIndex: i
          });
        }
        onConnectorsChange(updatedConnectors);
      }
    }

    onShapesChange([...shapes, newShape]);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / (zoom / 100);
    const y = (e.clientY - rect.top) / (zoom / 100);

    const clickedShape = shapes.find(s => {
      const scale = s.scale || 1;
      return x >= s.x && x <= s.x + (s.width / SHAPE_SIZE_SCALE) * scale &&
             y >= s.y && y <= s.y + (s.height / SHAPE_SIZE_SCALE) * scale;
    });

    if (clickedShape && (clickedShape.type === 'InputL' || clickedShape.type === 'ToggleSwitch' || clickedShape.type === 'PassSwitch')) {
      const newShapes = shapes.map(s => {
        if (s.id === clickedShape.id) {
          if (s.type === 'PassSwitch') {
            const newState = s.state === 1 ? 0 : 1;
            return { ...s, state: newState, color: newState === 1 ? 'green' : 'gray' };
          }
          const newValue = s.outputs[0].value === 1 ? 0 : 1;
          return {
            ...s,
            color: newValue === 1 ? 'green' : 'red',
            outputs: s.outputs.map(o => ({ ...o, value: newValue }))
          };
        }
        return s;
      });
      onShapesChange(newShapes);
    } else if (clickedShape && clickedShape.type === 'Text') {
      const newText = prompt('Enter text:', clickedShape.label);
      if (newText !== null) {
        onShapesChange(shapes.map(s => s.id === clickedShape.id ? { ...s, label: newText } : s));
      }
    } else if (clickedShape && (clickedShape.type === 'Clock' || clickedShape.type === 'Clock_ms' || clickedShape.type === 'Clock_Hz_Adj' || clickedShape.type === 'Clock_ms_Adj')) {
      const isMs = clickedShape.type === 'Clock_ms' || clickedShape.type === 'Clock_ms_Adj';
      const currentVal = isMs ? (1000 / (clickedShape.frequency || 1)).toFixed(0) : (clickedShape.frequency || 1);
      const unit = isMs ? 'ms' : 'Hz';
      const newValStr = prompt(`Enter ${isMs ? 'Period' : 'Frequency'} (${unit}):`, currentVal.toString());
      if (newValStr !== null) {
        const newVal = parseFloat(newValStr);
        if (!isNaN(newVal) && newVal > 0) {
          const nextFreq = isMs ? 1000 / newVal : newVal;
          onShapesChange(shapes.map(s => s.id === clickedShape.id ? { ...s, frequency: nextFreq } : s));
        }
      }
    }
  };

  return (
    <div className="flex-1 bg-dk-darker-bg overflow-auto relative p-8 custom-scrollbar">
      <div 
        style={{ 
          width: `${2000 * (zoom / 100)}px`, 
          height: `${1500 * (zoom / 100)}px`,
          position: 'relative'
        }}
      >
        <canvas
          ref={canvasRef}
          width={2000}
          height={1500}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onDoubleClick={handleDoubleClick}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{ 
            transform: `scale(${zoom / 100})`, 
            transformOrigin: 'top left',
            cursor: isDragging ? 'grabbing' : 'crosshair',
            position: 'absolute',
            top: 0,
            left: 0
          }}
          className="bg-white shadow-2xl rounded-sm"
        />
      </div>
    </div>
  );
};

export default CircuitCanvas;
