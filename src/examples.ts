import { Shape, Connector, CircuitData } from './types';

export const EXAMPLES: Record<string, CircuitData> = {
  'Basic AND Gate': {
    fileName: 'Basic AND Gate',
    shapes: [
      { id: 's1', type: 'ToggleSwitch', x: 50, y: 50, width: 100, height: 50, label: 'Input A', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'in_a', color: 'gray' },
      { id: 's2', type: 'ToggleSwitch', x: 50, y: 120, width: 100, height: 50, label: 'Input B', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'in_b', color: 'gray' },
      { id: 'g1', type: 'AND', x: 200, y: 85, width: 100, height: 50, label: 'AND Gate', inputs: [{ x: 0, y: 15, label: 'A', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'B', value: 0, name: 'in_b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'out_y' }], name: 'and_gate', color: 'gray' },
      { id: 'l1', type: 'OutPutL', x: 350, y: 85, width: 100, height: 50, label: 'Output', inputs: [{ x: 50, y: 60, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'out_led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 10, width: 400, height: 30, label: 'Basic AND Gate: Output is HIGH only if both inputs are HIGH.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '16px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 's1', endShapeId: 'g1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 's2', endShapeId: 'g1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'g1', endShapeId: 'l1', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74138 Decoder Demo': {
    fileName: '74138 Decoder',
    shapes: [
      { id: 'sw0', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw0', color: 'gray' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1', color: 'gray' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 50, y: 200, width: 80, height: 40, label: 'G1 (Enable)', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'ic', type: 'IC74138', x: 200, y: 50, width: 120, height: 240, label: '74138 Decoder', inputs: [
        { x: 0, y: 20, label: 'A', value: 0, name: 'a' },
        { x: 0, y: 45, label: 'B', value: 0, name: 'b' },
        { x: 0, y: 70, label: 'C', value: 0, name: 'c' },
        { x: 0, y: 95, label: 'G1', value: 0, name: 'g1' },
        { x: 0, y: 120, label: 'G2A', value: 0, name: 'g2a' },
        { x: 0, y: 145, label: 'G2B', value: 0, name: 'g2b' }
      ], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Y${i}`, value: 1, name: `y${i}` })), name: 'ic', color: 'gray' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led_${i}`, type: 'OutPutL', x: 400, y: 20 + i * 35, width: 60, height: 30, label: `L${i}`, inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: `led_${i}`, color: 'red' })),
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: '74138 Decoder: Decodes 3-bit input to one of 8 active-low outputs.\nG1 must be HIGH, G2A/G2B must be LOW to enable.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c0', startShapeId: 'sw0', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl_${i}`, startShapeId: 'ic', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '74151 8-to-1 Mux': {
    fileName: '74151 Mux',
    shapes: [
      { id: 'sw_sel', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Select A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_sel', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 50, y: 120, width: 80, height: 40, label: 'Data D0', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'low', type: 'LowConstant', x: 50, y: 180, width: 80, height: 40, label: 'Data D1', inputs: [], outputs: [{ x: 70, y: 20, label: '0', value: 0, name: 'out' }], name: 'low', color: 'gray' },
      { id: 'ic', type: 'IC74151', x: 200, y: 50, width: 120, height: 240, label: '74151 Mux', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 0, y: 15 + i * 18, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [{ x: 120, y: 30, label: 'Y', value: 0, name: 'y' }, { x: 120, y: 60, label: 'W', value: 1, name: 'w' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'Output Y', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 320, width: 500, height: 50, label: '74151 8-to-1 Multiplexer: Selects one of 8 data inputs based on 3 select lines (A, B, C).', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_sel', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '4017 LED Chaser': {
    fileName: '4017 Chaser',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 2 },
      { id: 'ic', type: 'IC4017', x: 200, y: 50, width: 120, height: 240, label: '4017 Decade', inputs: [{ x: 0, y: 20, label: 'CLK', value: 0, name: 'clk' }, { x: 0, y: 45, label: 'INH', value: 0, name: 'inh' }, { x: 0, y: 70, label: 'RST', value: 0, name: 'rst' }], outputs: Array.from({ length: 10 }, (_, i) => ({ x: 120, y: 15 + i * 22, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'ic', color: 'gray' },
      ...Array.from({ length: 5 }, (_, i) => ({ id: `led_${i}`, type: 'LED_SMD', x: 400, y: 20 + i * 40, width: 20, height: 20, label: `L${i}`, inputs: [{ x: 5, y: 5, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'gray' })),
      { id: 't1', type: 'Text', x: 50, y: 320, width: 500, height: 50, label: '4017 Decade Counter: Sequences through 10 outputs on each clock pulse.\nUsed here for a 5-LED chaser.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      ...Array.from({ length: 5 }, (_, i) => ({ id: `c_led_${i}`, startShapeId: 'ic', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '4026 7-Seg Counter': {
    fileName: '4026 Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'ic', type: 'IC4026', x: 200, y: 50, width: 120, height: 200, label: '4026 Counter', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'ic', color: 'gray' },
      { id: 'disp', type: 'Display', x: 400, y: 50, width: 100, height: 300, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 320, width: 500, height: 50, label: '4026 Counter/Decoder: Directly drives a 7-segment display from a clock input.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_seg_${i}`, startShapeId: 'ic', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  'JK Flip-Flop Counter': {
    fileName: 'JK Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 100, height: 50, label: 'Clock', inputs: [], outputs: [{ x: 75, y: 25, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'high', type: 'HighConstant', x: 50, y: 200, width: 80, height: 40, label: 'Logic 1', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      ...Array.from({ length: 3 }, (_, i) => ({ id: `ff_${i}`, type: 'JK_Flip_Flop', x: 200 + i * 150, y: 100, width: 100, height: 120, label: `Bit ${i}`, inputs: [{ x: 0, y: 20, label: 'J', value: 1, name: 'j' }, { x: 0, y: 60, label: 'CLK', value: 0, name: 'clk' }, { x: 0, y: 100, label: 'K', value: 1, name: 'k' }], outputs: [{ x: 100, y: 20, label: 'Q', value: 0, name: 'q' }, { x: 100, y: 100, label: '!Q', value: 1, name: 'nq' }], name: `ff_${i}`, color: 'gray' })),
      ...Array.from({ length: 3 }, (_, i) => ({ id: `led_${i}`, type: 'OutPutL', x: 220 + i * 150, y: 250, width: 60, height: 30, label: `Q${i}`, inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'green' })),
      { id: 't1', type: 'Text', x: 50, y: 320, width: 600, height: 50, label: '3-Bit Ripple Counter: Each JK Flip-Flop is in toggle mode (J=K=1).\nThe output of one FF drives the clock of the next.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'cj0', startShapeId: 'high', endShapeId: 'ff_0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'ck0', startShapeId: 'high', endShapeId: 'ff_0', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'cj1', startShapeId: 'high', endShapeId: 'ff_1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'ck1', startShapeId: 'high', endShapeId: 'ff_1', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'cj2', startShapeId: 'high', endShapeId: 'ff_2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'ck2', startShapeId: 'high', endShapeId: 'ff_2', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'cc0', startShapeId: 'clk', endShapeId: 'ff_0', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'cc1', startShapeId: 'ff_0', endShapeId: 'ff_1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'cc2', startShapeId: 'ff_1', endShapeId: 'ff_2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'cl0', startShapeId: 'ff_0', endShapeId: 'led_0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cl1', startShapeId: 'ff_1', endShapeId: 'led_1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cl2', startShapeId: 'ff_2', endShapeId: 'led_2', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'D Flip-Flop Shift Register': {
    fileName: 'D-FF Shift',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 150, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'data', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Data In', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'data', color: 'gray' },
      ...Array.from({ length: 3 }, (_, i) => ({ id: `ff_${i}`, type: 'D_Flip_Flop', x: 200 + i * 150, y: 80, width: 100, height: 100, label: `Reg ${i}`, inputs: [{ x: 0, y: 20, label: 'D', value: 0, name: 'd' }, { x: 0, y: 60, label: 'CLK', value: 0, name: 'clk' }], outputs: [{ x: 100, y: 20, label: 'Q', value: 0, name: 'q' }], name: `ff_${i}`, color: 'gray' })),
      ...Array.from({ length: 3 }, (_, i) => ({ id: `led_${i}`, type: 'OutPutL', x: 220 + i * 150, y: 220, width: 60, height: 30, label: `Q${i}`, inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'blue' })),
      { id: 't1', type: 'Text', x: 50, y: 320, width: 600, height: 50, label: 'D Flip-Flop Shift Register: Data is shifted from one register to the next on each clock pulse.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_d0', startShapeId: 'data', endShapeId: 'ff_0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_c0', startShapeId: 'clk', endShapeId: 'ff_0', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_d1', startShapeId: 'ff_0', endShapeId: 'ff_1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_c1', startShapeId: 'clk', endShapeId: 'ff_1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_d2', startShapeId: 'ff_1', endShapeId: 'ff_2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_c2', startShapeId: 'clk', endShapeId: 'ff_2', startOutputIndex: 0, endInputIndex: 1 },
      ...Array.from({ length: 3 }, (_, i) => ({ id: `c_l_${i}`, startShapeId: `ff_${i}`, endShapeId: `led_${i}`, startOutputIndex: 0, endInputIndex: 0 })),
    ]
  },
  'MCU Binary Counter': {
    fileName: 'MCU Counter',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 100, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: [{ x: 0, y: 20, label: 'D0 (CLK)', value: 0, name: 'd0' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'clk', type: 'Clock', x: 20, y: 70, width: 60, height: 30, label: 'Clock', inputs: [], outputs: [{ x: 50, y: 15, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 2 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led_${i}`, type: 'LED_SMD', x: 300, y: 20 + i * 35, width: 20, height: 20, label: `B${i}`, inputs: [{ x: 5, y: 5, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'gray' })),
      { id: 't1', type: 'Text', x: 50, y: 350, width: 400, height: 50, label: 'MCU Binary Counter: The ATmega328P increments an internal 8-bit counter\non each clock pulse and outputs it to Port B.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 0 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `c_led_${i}`, startShapeId: 'mcu', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  'MCU PWM Motor Control': {
    fileName: 'MCU Motor',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 100, y: 50, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [{ x: 140, y: 20, label: 'PWM', value: 0, name: 'pb0' }], name: 'mcu', color: 'gray' },
      { id: 'motor', type: 'Motor', x: 350, y: 100, width: 120, height: 120, label: 'DC Motor', inputs: [{ x: 0, y: 60, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 500, height: 50, label: 'MCU PWM Motor Control: The ATmega328P generates a PWM signal to control the speed of the DC motor.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'mcu', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '4-Digit Multiplexed Counter': {
    fileName: '4-Digit Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 100, height: 50, label: '10Hz Clock', inputs: [], outputs: [{ x: 75, y: 25, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 10 },
      { id: 'cnt', type: 'IC7490', x: 200, y: 50, width: 120, height: 200, label: '7490 Counter', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt', color: 'gray' },
      { id: 'dec', type: 'IC7447', x: 400, y: 50, width: 120, height: 200, label: '7447 Decoder', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `A${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 50, y: 200, width: 80, height: 40, label: 'Digit Enable', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'disp', type: 'Display4Digit', x: 600, y: 100, width: 240, height: 100, label: '4-Digit Display', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 0, y: 10 + i * 15, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 600, height: 50, label: '4-Digit Multiplexed Counter: The counter drives the decoder, which drives the segments.\nDigit 1 is enabled by a HIGH constant.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cq${i}`, startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: i, endInputIndex: i })),
      ...Array.from({ length: 7 }, (_, i) => ({ id: `cd${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
      { id: 'cd1', startShapeId: 'high', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 8 },
    ]
  },
  'Buzzer & Motor Alarm': {
    fileName: 'Alarm System',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 100, width: 100, height: 50, label: 'Alarm Switch', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw', color: 'gray' },
      { id: 'buzz', type: 'Buzzer', x: 250, y: 50, width: 80, height: 80, label: 'Alarm Buzzer', inputs: [{ x: 0, y: 40, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'buzz', color: 'gray' },
      { id: 'motor', type: 'Motor', x: 250, y: 150, width: 100, height: 100, label: 'Warning Motor', inputs: [{ x: 0, y: 50, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 280, width: 400, height: 50, label: 'Alarm System: When the switch is HIGH, the buzzer sounds and the motor rotates as a visual warning.', inputs: [], outputs: [], name: 'desc', color: '#f87171', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'buzz', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'OLED Status Panel': {
    fileName: 'OLED Status',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 100, width: 100, height: 50, label: 'System Status', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw', color: 'gray' },
      { id: 'oled', type: 'OLED_Display', x: 250, y: 100, width: 150, height: 80, label: 'Status Panel', inputs: [{ x: 0, y: 40, label: 'Signal', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 200, width: 400, height: 50, label: 'OLED Status: Displays the current state of the system signal (HIGH or LOW).', inputs: [], outputs: [], name: 'desc', color: '#60a5fa', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'oled', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'RGB LED PWM Demo': {
    fileName: 'RGB PWM',
    shapes: [
      { id: 'r_clk', type: 'Clock', x: 50, y: 50, width: 80, height: 40, label: 'Red PWM', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'r_clk', color: 'gray', frequency: 5 },
      { id: 'g_clk', type: 'Clock', x: 50, y: 120, width: 80, height: 40, label: 'Grn PWM', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'g_clk', color: 'gray', frequency: 3 },
      { id: 'b_clk', type: 'Clock', x: 50, y: 190, width: 80, height: 40, label: 'Blu PWM', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'b_clk', color: 'gray', frequency: 1 },
      { id: 'rgb', type: 'RGB_LED', x: 250, y: 100, width: 60, height: 60, label: 'RGB LED', inputs: [{ x: 0, y: 10, label: 'R', value: 0, name: 'r' }, { x: 0, y: 30, label: 'G', value: 0, name: 'g' }, { x: 0, y: 50, label: 'B', value: 0, name: 'b' }], outputs: [], name: 'rgb', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 280, width: 400, height: 50, label: 'RGB LED PWM: Three independent clock signals drive the R, G, and B channels\nof the LED to create various colors.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'r_clk', endShapeId: 'rgb', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'g_clk', endShapeId: 'rgb', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'b_clk', endShapeId: 'rgb', startOutputIndex: 0, endInputIndex: 2 },
    ]
  },
  'Elevator Control 4-Levels': {
    fileName: 'Elevator 4-Levels',
    shapes: [
      { id: 'f1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Floor 1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'f1', color: 'gray' },
      { id: 'f2', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Floor 2', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'f2', color: 'gray' },
      { id: 'f3', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Floor 3', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'f3', color: 'gray' },
      { id: 'f4', type: 'ToggleSwitch', x: 50, y: 200, width: 80, height: 40, label: 'Floor 4', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'f4', color: 'gray' },
      { id: 'logic', type: 'IC74147', x: 200, y: 50, width: 120, height: 220, label: 'Priority Encoder', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i + 1}`, value: 1, name: `in_${i + 1}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Y${i}`, value: 1, name: `out_${i}` })), name: 'logic', color: 'gray' },
      { id: 'disp', type: 'Display', x: 400, y: 50, width: 100, height: 300, label: 'Floor Indicator', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'motor', type: 'Motor', x: 550, y: 100, width: 100, height: 100, label: 'Lift Motor', inputs: [{ x: 0, y: 50, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 60, label: 'Elevator Control (4 Levels): Uses a 74147 priority encoder to detect floor calls.\nThe floor number is shown on the 7-segment display.', inputs: [], outputs: [], name: 'desc', color: '#fbbf24', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'f1', endShapeId: 'logic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'f2', endShapeId: 'logic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'f3', endShapeId: 'logic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'f4', endShapeId: 'logic', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'logic', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'logic', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c7', startShapeId: 'f2', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74161 Binary Counter Demo': {
    fileName: '74161 Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 2 },
      { id: 'high', type: 'HighConstant', x: 50, y: 50, width: 80, height: 40, label: 'Enable', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'ic', type: 'IC74161', x: 200, y: 50, width: 120, height: 220, label: '74161 Counter', inputs: [
        { x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' },
        { x: 0, y: 35, label: 'CLR', value: 1, name: 'clr' },
        { id: 'ld', x: 0, y: 55, label: 'LD', value: 1, name: 'ld' },
        { x: 0, y: 75, label: 'ENP', value: 1, name: 'enp' },
        { x: 0, y: 95, label: 'ENT', value: 1, name: 'ent' }
      ], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 40, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'ic', color: 'gray' },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `led_${i}`, type: 'OutPutL', x: 400, y: 20 + i * 50, width: 60, height: 30, label: `Q${i}`, inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'green' })),
      { id: 't1', type: 'Text', x: 50, y: 320, width: 500, height: 50, label: '74161 4-Bit Binary Counter: Increments on each clock pulse when enabled.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 4 },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cl_${i}`, startShapeId: 'ic', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '74153 Dual 4-to-1 Mux': {
    fileName: '74153 Mux',
    shapes: [
      { id: 'sw_sel', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Select A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_sel', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 50, y: 120, width: 80, height: 40, label: 'Data 1D0', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'ic', type: 'IC74153', x: 200, y: 50, width: 120, height: 260, label: '74153 Mux', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [{ x: 120, y: 25, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 125, label: '2Y', value: 0, name: '2y' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'Output 1Y', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 320, width: 500, height: 50, label: '74153 Dual 4-to-1 Multiplexer: Two independent muxes in one package.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_sel', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '4001 CMOS NOR Demo': {
    fileName: '4001 NOR',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'In 1A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1', color: 'gray' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'In 1B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2', color: 'gray' },
      { id: 'ic', type: 'IC4001', x: 200, y: 50, width: 100, height: 110, label: '4001 NOR', inputs: [{ x: 0, y: 15, label: '1A', value: 0, name: '1a' }, { x: 0, y: 35, label: '1B', value: 0, name: '1b' }], outputs: [{ x: 100, y: 25, label: '1Y', value: 0, name: '1y' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'red' },
      { id: 't1', type: 'Text', x: 50, y: 200, width: 400, height: 50, label: '4001 Quad 2-Input NOR Gate: CMOS logic gate that outputs HIGH only if both inputs are LOW.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '4011 CMOS NAND Demo': {
    fileName: '4011 NAND',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'In 1A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1', color: 'gray' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'In 1B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2', color: 'gray' },
      { id: 'ic', type: 'IC4011', x: 200, y: 50, width: 100, height: 110, label: '4011 NAND', inputs: [{ x: 0, y: 15, label: '1A', value: 0, name: '1a' }, { x: 0, y: 35, label: '1B', value: 0, name: '1b' }], outputs: [{ x: 100, y: 25, label: '1Y', value: 0, name: '1y' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 200, width: 400, height: 50, label: '4011 Quad 2-Input NAND Gate: CMOS logic gate that outputs LOW only if both inputs are HIGH.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'MCU OLED Status Display': {
    fileName: 'MCU OLED',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 50, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [{ x: 140, y: 20, label: 'SDA', value: 0, name: 'pb0' }], name: 'mcu', color: 'gray' },
      { id: 'oled', type: 'OLED_Display', x: 300, y: 100, width: 150, height: 80, label: 'OLED Panel', inputs: [{ x: 0, y: 40, label: 'I2C', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 500, height: 50, label: 'MCU OLED Status: The ATmega328P communicates with an OLED display to show system information.', inputs: [], outputs: [], name: 'desc', color: '#60a5fa', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'mcu', endShapeId: 'oled', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'MCU RGB LED Controller': {
    fileName: 'MCU RGB',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 50, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [{ x: 140, y: 20, label: 'R', value: 0, name: 'pb0' }, { x: 140, y: 45, label: 'G', value: 0, name: 'pb1' }, { x: 140, y: 70, label: 'B', value: 0, name: 'pb2' }], name: 'mcu', color: 'gray' },
      { id: 'rgb', type: 'RGB_LED', x: 300, y: 100, width: 60, height: 60, label: 'RGB LED', inputs: [{ x: 0, y: 10, label: 'R', value: 0, name: 'r' }, { x: 0, y: 30, label: 'G', value: 0, name: 'g' }, { x: 0, y: 50, label: 'B', value: 0, name: 'b' }], outputs: [], name: 'rgb', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 500, height: 50, label: 'MCU RGB Controller: The ATmega328P controls an RGB LED to cycle through colors using PWM.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 2, endInputIndex: 2 },
    ]
  },
  'Advanced Traffic Light': {
    fileName: 'Traffic Light',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Timer', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'cnt', type: 'IC7490', x: 200, y: 50, width: 120, height: 180, label: 'Counter', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt', color: 'gray' },
      { id: 'red', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'RED', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'red', color: 'red' },
      { id: 'yel', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'YELLOW', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'yel', color: 'yellow' },
      { id: 'grn', type: 'OutPutL', x: 400, y: 150, width: 60, height: 30, label: 'GREEN', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'grn', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: 'Traffic Light: A 7490 counter sequences through states.\nLogic gates (not shown for simplicity) would decode states to lights.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'cnt', endShapeId: 'red', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'cnt', endShapeId: 'yel', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'cnt', endShapeId: 'grn', startOutputIndex: 2, endInputIndex: 0 },
    ]
  },
  'Digital Clock System': {
    fileName: 'Digital Clock',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: '1Hz Pulse', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'cnt_s', type: 'IC7490', x: 150, y: 50, width: 100, height: 150, label: 'Seconds', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt_s', color: 'gray' },
      { id: 'cnt_m', type: 'IC7490', x: 300, y: 50, width: 100, height: 150, label: 'Minutes', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt_m', color: 'gray' },
      { id: 'disp', type: 'Display4Digit', x: 450, y: 50, width: 320, height: 100, label: 'Time Display', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 20 + i * 25, y: 100, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 450, y: 180, width: 60, height: 30, label: 'EN', inputs: [], outputs: [{ x: 50, y: 15, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 600, height: 50, label: 'Digital Clock: Cascaded 7490 counters track seconds and minutes.\nThe 4-digit display shows the time in multiplexed mode.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt_s', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'cnt_s', endShapeId: 'cnt_m', startOutputIndex: 3, endInputIndex: 0 },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cs${i}`, startShapeId: 'cnt_s', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cm${i}`, startShapeId: 'cnt_m', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i + 4 })),
      { id: 'ce', startShapeId: 'high', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 8 },
    ]
  },
  'Decimal to Hex Decoder': {
    fileName: 'Dec to Hex',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Input 9', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw', color: 'gray' },
      { id: 'enc', type: 'IC74147', x: 200, y: 50, width: 120, height: 220, label: '74147 Encoder', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i + 1}`, value: 1, name: `in_${i + 1}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Y${i}`, value: 1, name: `out_${i}` })), name: 'enc', color: 'gray' },
      { id: 'oled', type: 'OLED_Display', x: 400, y: 100, width: 150, height: 80, label: 'Hex Output', inputs: [{ x: 0, y: 40, label: 'Data', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: 'Decimal to Hex: Converts decimal button presses to BCD/Hex values using a priority encoder.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'enc', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'c2', startShapeId: 'enc', endShapeId: 'oled', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Arduino UNO R3 Blink': {
    fileName: 'Arduino Blink',
    shapes: [
      { id: 'uno', type: 'Arduino_UNO_R3', x: 100, y: 50, width: 240, height: 120, label: 'Arduino UNO', inputs: [], outputs: [], name: 'uno', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'Pin 13 LED', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'orange' },
      { id: 't1', type: 'Text', x: 50, y: 200, width: 500, height: 50, label: 'Arduino UNO R3: The classic development board. Pin 13 is often used for the built-in blink example.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: []
  },
  '7485 Magnitude Comparator': {
    fileName: '7485 Comparator',
    shapes: [
      { id: 'sw_a', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'A > B?', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_a', color: 'gray' },
      { id: 'ic', type: 'IC7485', x: 200, y: 50, width: 120, height: 260, label: '7485 Comparator', inputs: Array.from({ length: 11 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `In${i}`, value: 0, name: `in_${i}` })), outputs: [{ x: 120, y: 50, label: 'A<B', value: 0, name: 'altb' }, { x: 120, y: 100, label: 'A=B', value: 1, name: 'aeqb' }, { x: 120, y: 150, label: 'A>B', value: 0, name: 'agtb' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 150, width: 60, height: 30, label: 'A > B', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 330, width: 500, height: 50, label: '7485 Comparator: Compares two 4-bit numbers (A and B) and indicates if A > B, A < B, or A = B.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 2, endInputIndex: 0 },
    ]
  },
  '74181 ALU Demo': {
    fileName: '74181 ALU',
    shapes: [
      { id: 'ic', type: 'IC74181', x: 200, y: 50, width: 140, height: 300, label: '74181 ALU', inputs: Array.from({ length: 5 }, (_, i) => ({ x: 0, y: 20 + i * 40, label: `In${i}`, value: 0, name: `in_${i}` })), outputs: [{ x: 140, y: 40, label: 'F', value: 0, name: 'f' }, { x: 140, y: 80, label: 'Cn+4', value: 0, name: 'cn4' }, { x: 140, y: 120, label: 'A=B', value: 0, name: 'aeqb' }], name: 'ic', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 370, width: 500, height: 50, label: '74181 ALU: A 4-bit Arithmetic Logic Unit capable of 16 binary functions and 16 arithmetic operations.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Orbitron' },
    ] as Shape[],
    connectors: []
  },
  '4013 Dual D Flip-Flop': {
    fileName: '4013 D-FF',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'ic', type: 'IC4013', x: 200, y: 50, width: 120, height: 180, label: '4013 D-FF', inputs: [{ x: 0, y: 20, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 45, label: 'CLK1', value: 0, name: 'clk1' }, { x: 0, y: 70, label: 'SET1', value: 0, name: 's1' }, { x: 0, y: 95, label: 'RST1', value: 0, name: 'r1' }], outputs: [{ x: 120, y: 20, label: 'Q1', value: 0, name: 'q1' }, { x: 120, y: 45, label: '!Q1', value: 1, name: 'nq1' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'Q1', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'blue' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '4013 Dual D Flip-Flop: A CMOS integrated circuit with two independent D-type flip-flops.', inputs: [], outputs: [], name: 'desc', color: '#60a5fa', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '4066 Quad Bilateral Switch': {
    fileName: '4066 Switch',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Control', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw', color: 'gray' },
      { id: 'sig', type: 'Clock', x: 50, y: 120, width: 80, height: 40, label: 'Signal', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'sig', color: 'gray', frequency: 5 },
      { id: 'ic', type: 'IC4066', x: 200, y: 50, width: 120, height: 180, label: '4066 Switch', inputs: [{ x: 0, y: 20, label: 'IN1', value: 0, name: 'in1' }, { x: 0, y: 60, label: 'CTRL1', value: 0, name: 'ctrl1' }], outputs: [{ x: 120, y: 20, label: 'OUT1', value: 0, name: 'out1' }], name: 'ic', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'Switched Sig', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '4066 Quad Bilateral Switch: Digitally controls the passage of signals.\nThe signal only passes when Control is HIGH.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sig', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'MCU Serial to Parallel': {
    fileName: 'MCU Serial',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 50, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [{ x: 140, y: 20, label: 'DATA', value: 0, name: 'd0' }, { x: 140, y: 50, label: 'CLK', value: 0, name: 'd1' }, { x: 140, y: 80, label: 'LATCH', value: 0, name: 'd2' }], name: 'mcu', color: 'gray' },
      { id: 'shift', type: 'IC74HC595', x: 250, y: 50, width: 120, height: 180, label: '74HC595', inputs: [{ x: 0, y: 30, label: 'DS', value: 0, name: 'ds' }, { x: 0, y: 60, label: 'SHCP', value: 0, name: 'shcp' }, { x: 0, y: 90, label: 'STCP', value: 0, name: 'stcp' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'shift', color: 'gray' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led_${i}`, type: 'LED_SMD', x: 450, y: 20 + i * 30, width: 20, height: 20, label: `L${i}`, inputs: [{ x: 5, y: 5, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'gray' })),
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU Serial to Parallel: ATmega328P expands its I/O using a 74HC595 shift register to drive 8 LEDs.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'mcu', endShapeId: 'shift', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'mcu', endShapeId: 'shift', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'mcu', endShapeId: 'shift', startOutputIndex: 2, endInputIndex: 2 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl_${i}`, startShapeId: 'shift', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  'MCU Temperature Monitor': {
    fileName: 'MCU Temp',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 50, width: 140, height: 280, label: 'MCU', inputs: [{ x: 0, y: 20, label: 'Sensor', value: 0, name: 'd0' }], outputs: [{ x: 140, y: 20, label: 'Alert', value: 0, name: 'pb0' }], name: 'mcu', color: 'gray' },
      { id: 'clk', type: 'Clock', x: 20, y: 70, width: 60, height: 30, label: 'Sensor', inputs: [], outputs: [{ x: 50, y: 15, label: 'OUT', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 0.5 },
      { id: 'oled', type: 'OLED_Display', x: 300, y: 100, width: 150, height: 80, label: 'Temp Panel', inputs: [{ x: 0, y: 40, label: 'Data', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 'buzz', type: 'Buzzer', x: 300, y: 200, width: 60, height: 60, label: 'Alarm', inputs: [{ x: 0, y: 30, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'buzz', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 500, height: 50, label: 'MCU Temperature Monitor: Simulates a temperature sensor input. If the signal is HIGH, the alarm sounds.', inputs: [], outputs: [], name: 'desc', color: '#f87171', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'mcu', endShapeId: 'oled', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'mcu', endShapeId: 'buzz', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74LS Series Counter': {
    fileName: '74LS Counter',
    shapes: [
      { id: 'cnt', type: 'IC7490', x: 200, y: 50, width: 120, height: 200, label: '74LS90 BCD', inputs: [{ x: 0, y: 20, label: 'CP0', value: 0, name: 'cp0' }, { x: 0, y: 45, label: 'CP1', value: 0, name: 'cp1' }, { x: 0, y: 70, label: 'MR1', value: 0, name: 'mr1' }, { x: 0, y: 95, label: 'MR2', value: 0, name: 'mr2' }], outputs: [{ x: 120, y: 20, label: 'Q0', value: 0, name: 'q0' }, { x: 120, y: 50, label: 'Q1', value: 0, name: 'q1' }, { x: 120, y: 80, label: 'Q2', value: 0, name: 'q2' }, { x: 120, y: 110, label: 'Q3', value: 1, name: 'q3' }], name: 'cnt', color: 'gray', state: { q0: 0, q123: 4 } },
      { id: 'and', type: 'IC7408', x: 350, y: 200, width: 100, height: 120, label: '74LS08 (Reset)', inputs: [{ x: 0, y: 20, label: '1A', value: 0, name: '1a' }, { x: 0, y: 40, label: '1B', value: 1, name: '1b' }], outputs: [{ x: 100, y: 30, label: '1Y', value: 0, name: '1y' }], name: 'and', color: 'gray' },
      { id: 'dec', type: 'IC7447', x: 400, y: 50, width: 120, height: 200, label: '74LS47 Decoder', inputs: [{ x: 0, y: 20, label: 'A0', value: 0, name: 'in_0' }, { x: 0, y: 50, label: 'A1', value: 0, name: 'in_1' }, { x: 0, y: 80, label: 'A2', value: 0, name: 'in_2' }, { x: 0, y: 110, label: 'A3', value: 1, name: 'in_3' }], outputs: [{ x: 120, y: 15, label: 'a', value: 1, name: 'out_0' }, { x: 120, y: 35, label: 'b', value: 1, name: 'out_1' }, { x: 120, y: 55, label: 'c', value: 1, name: 'out_2' }, { x: 120, y: 75, label: 'd', value: 1, name: 'out_3' }, { x: 120, y: 95, label: 'e', value: 1, name: 'out_4' }, { x: 120, y: 115, label: 'f', value: 1, name: 'out_5' }, { x: 120, y: 135, label: 'g', value: 1, name: 'out_6' }], name: 'dec', color: 'gray' },
      { id: 'disp', type: 'Display', x: 600, y: 50, width: 100, height: 300, label: '7-Seg (Anode)', inputs: [{ x: 0, y: 10, label: 'A', value: 1, name: 'seg_0' }, { x: 0, y: 35, label: 'B', value: 1, name: 'seg_1' }, { x: 0, y: 60, label: 'C', value: 1, name: 'seg_2' }, { x: 0, y: 85, label: 'D', value: 1, name: 'seg_3' }, { x: 0, y: 110, label: 'E', value: 1, name: 'seg_4' }, { x: 0, y: 135, label: 'F', value: 1, name: 'seg_5' }, { x: 0, y: 160, label: 'G', value: 1, name: 'seg_6' }], outputs: [], name: 'disp', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 650, height: 80, label: '74LS Series Counter: \n1. 555 Timer generates pulses.\n2. 74LS90 counts pulses in BCD.\n3. 74LS08 AND gate resets the counter at 10 (Q1 & Q3 HIGH).\n4. 74LS47 Decodes BCD to 7-Segment.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Orbitron' },
      { id: 'xmfhg3kwd', type: 'IC555', x: 96, y: 83, width: 100, height: 80, label: 'IC555', inputs: [{ x: 0, y: 20, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 40, label: 'THRES', value: 1, name: 'thres' }, { x: 0, y: 60, label: 'RESET', value: 1, name: 'reset' }], outputs: [{ x: 100, y: 40, label: 'OUT', value: 0, name: 'out' }], name: 'Shape_64m9y', color: 'gray', font: '14px Orbitron', state: { q: 0 } },
      { id: 'oga1uadd9', type: 'Oscilloscope', x: 185, y: 201, width: 160, height: 100, label: 'Oscilloscope', inputs: [{ x: 0, y: 15, label: 'CH1', value: 0, name: 'ch1' }, { x: 0, y: 35, label: 'CH2', value: 0, name: 'ch2' }, { x: 0, y: 55, label: 'CH3', value: 0, name: 'ch3' }, { x: 0, y: 75, label: 'CH4', value: 0, name: 'ch4' }], outputs: [], name: 'Shape_2y3qu', color: 'gray', font: '14px Orbitron' },
      { id: 'ffmd7e6q0', type: 'Clock', x: 22, y: 41, width: 100, height: 50, label: 'Clock\n', inputs: [], outputs: [{ x: 75, y: 25, label: 'CLK', value: 1, name: 'clk' }], name: 'Shape_y2lmf', color: 'green', font: '14px Orbitron', frequency: 1 }
    ] as Shape[],
    connectors: [
      { id: 'c2', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c7', startShapeId: 'cnt', endShapeId: 'and', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'cnt', endShapeId: 'and', startOutputIndex: 3, endInputIndex: 1 },
      { id: 'c9', startShapeId: 'and', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c10', startShapeId: 'and', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'cd0', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd1', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'cd2', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'cd3', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'cd4', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 4, endInputIndex: 4 },
      { id: 'cd5', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 5, endInputIndex: 5 },
      { id: 'cd6', startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: 6, endInputIndex: 6 },
      { id: '277n31zgd', startShapeId: 'xmfhg3kwd', endShapeId: 'oga1uadd9', startOutputIndex: 0, endInputIndex: 2 },
      { id: '3qvv23015', startShapeId: 'xmfhg3kwd', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'zyhragowd', startShapeId: 'ffmd7e6q0', endShapeId: 'xmfhg3kwd', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'wcmbl6m8r', startShapeId: 'ffmd7e6q0', endShapeId: 'xmfhg3kwd', startOutputIndex: 0, endInputIndex: 0 }
    ]
  },
  '74LS Digital Clock': {
    fileName: '74LS Digital Clock',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 150, width: 100, height: 80, label: '1Hz Pulse', inputs: [{ x: 0, y: 20, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 40, label: 'THRES', value: 1, name: 'thres' }, { x: 0, y: 60, label: 'RESET', value: 1, name: 'reset' }], outputs: [{ x: 100, y: 40, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray', frequency: 1 },
      { id: 'cnt_u', type: 'IC7490', x: 200, y: 50, width: 100, height: 150, label: 'Units', inputs: [{ x: 0, y: 20, label: 'CP0', value: 0, name: 'cp0' }, { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' }, { x: 0, y: 60, label: 'MR1', value: 0, name: 'mr1' }, { x: 0, y: 80, label: 'MR2', value: 0, name: 'mr2' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 20 + i * 25, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt_u', color: 'gray' },
      { id: 'dec_u', type: 'IC7447', x: 350, y: 50, width: 100, height: 150, label: 'Dec U', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 20 + i * 25, label: `A${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 7 }, (_, i) => ({ x: 100, y: 15 + i * 18, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec_u', color: 'gray' },
      { id: 'disp_u', type: 'Display', x: 500, y: 50, width: 80, height: 200, label: 'U', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 20, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp_u', color: 'gray' },
      { id: 'cnt_t', type: 'IC7490', x: 200, y: 250, width: 100, height: 150, label: 'Tens', inputs: [{ x: 0, y: 20, label: 'CP0', value: 0, name: 'cp0' }, { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' }, { x: 0, y: 60, label: 'MR1', value: 0, name: 'mr1' }, { x: 0, y: 80, label: 'MR2', value: 0, name: 'mr2' }], outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 20 + i * 25, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'cnt_t', color: 'gray' },
      { id: 'dec_t', type: 'IC7447', x: 350, y: 250, width: 100, height: 150, label: 'Dec T', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 20 + i * 25, label: `A${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 7 }, (_, i) => ({ x: 100, y: 15 + i * 18, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec_t', color: 'gray' },
      { id: 'disp_t', type: 'Display', x: 500, y: 250, width: 80, height: 200, label: 'T', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 20, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp_t', color: 'gray' },
      { id: 'and_t', type: 'IC7408', x: 50, y: 300, width: 100, height: 80, label: 'Reset Tens (6)', inputs: [{ x: 0, y: 20, label: '1A', value: 0, name: '1a' }, { x: 0, y: 40, label: '1B', value: 0, name: '1b' }], outputs: [{ x: 100, y: 30, label: '1Y', value: 0, name: '1y' }], name: 'and_t', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 450, width: 600, height: 60, label: '74LS Digital Clock (Seconds 00-59): \n1. 555 Timer (1Hz) drives Units counter.\n2. Units Q3 drives Tens counter.\n3. Tens counter resets at 6 (Q1 & Q2 HIGH).', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'cnt_u', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'cnt_u', endShapeId: 'cnt_u', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'cnt_u', endShapeId: 'cnt_t', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'cnt_t', endShapeId: 'cnt_t', startOutputIndex: 0, endInputIndex: 1 },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cu${i}`, startShapeId: 'cnt_u', endShapeId: 'dec_u', startOutputIndex: i, endInputIndex: i })),
      ...Array.from({ length: 7 }, (_, i) => ({ id: `du${i}`, startShapeId: 'dec_u', endShapeId: 'disp_u', startOutputIndex: i, endInputIndex: i })),
      ...Array.from({ length: 4 }, (_, i) => ({ id: `ct${i}`, startShapeId: 'cnt_t', endShapeId: 'dec_t', startOutputIndex: i, endInputIndex: i })),
      ...Array.from({ length: 7 }, (_, i) => ({ id: `dt${i}`, startShapeId: 'dec_t', endShapeId: 'disp_t', startOutputIndex: i, endInputIndex: i })),
      { id: 'cr1', startShapeId: 'cnt_t', endShapeId: 'and_t', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'cr2', startShapeId: 'cnt_t', endShapeId: 'and_t', startOutputIndex: 2, endInputIndex: 1 },
      { id: 'cr3', startShapeId: 'and_t', endShapeId: 'cnt_t', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'cr4', startShapeId: 'and_t', endShapeId: 'cnt_t', startOutputIndex: 0, endInputIndex: 3 },
    ]
  },
  '555 Astable: LED Blinker': {
    fileName: '555 Blinker',
    shapes: [
      { id: 'timer', type: 'IC555', x: 100, y: 100, width: 100, height: 120, label: '555 Astable', inputs: [{ x: 0, y: 30, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 60, label: 'THR', value: 0, name: 'thr' }, { x: 0, y: 90, label: 'RST', value: 1, name: 'rst' }], outputs: [{ x: 100, y: 60, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray', frequency: 1 },
      { id: 'led', type: 'OutPutL', x: 300, y: 115, width: 60, height: 30, label: 'LED', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'red' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 400, height: 50, label: '555 Astable LED Blinker: Generates a 1Hz square wave to blink the LED.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '555 Astable: PWM Motor Control': {
    fileName: '555 PWM Motor',
    shapes: [
      { id: 'timer', type: 'IC555', x: 100, y: 100, width: 100, height: 120, label: '555 PWM', inputs: [{ x: 0, y: 30, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 60, label: 'THR', value: 0, name: 'thr' }, { x: 0, y: 90, label: 'RST', value: 1, name: 'rst' }], outputs: [{ x: 100, y: 60, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray', frequency: 10 },
      { id: 'motor', type: 'Motor', x: 300, y: 100, width: 100, height: 100, label: 'DC Motor', inputs: [{ x: 0, y: 50, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 450, height: 50, label: '555 PWM Motor Control: High-frequency pulses (10Hz) drive the motor simulation.', inputs: [], outputs: [], name: 'desc', color: '#fbbf24', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '555 Astable: Fast Pulse + Scope': {
    fileName: '555 Scope',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 100, height: 120, label: '555 Fast', inputs: [{ x: 0, y: 30, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 60, label: 'THR', value: 0, name: 'thr' }, { x: 0, y: 90, label: 'RST', value: 1, name: 'rst' }], outputs: [{ x: 100, y: 60, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray', frequency: 5 },
      { id: 'scope', type: 'Oscilloscope', x: 250, y: 50, width: 300, height: 200, label: 'Pulse View', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 20 + i * 40, label: `CH${i + 1}`, value: 0, name: `ch${i + 1}` })), outputs: [], name: 'scope', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: '555 Fast Pulse: 5Hz signal visualized on the oscilloscope.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '555 Astable: 8-Bit Shift Register': {
    fileName: '555 Shift Reg',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 150, width: 100, height: 120, label: '555 Clock', inputs: [{ x: 0, y: 30, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 60, label: 'THR', value: 0, name: 'thr' }, { x: 0, y: 90, label: 'RST', value: 1, name: 'rst' }], outputs: [{ x: 100, y: 60, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray', frequency: 2 },
      { id: 'high', type: 'HighConstant', x: 50, y: 50, width: 80, height: 40, label: 'Data In', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 'shift', type: 'IC74HC595', x: 200, y: 50, width: 140, height: 260, label: '74HC595', inputs: [
        { x: 0, y: 20, label: 'SER', value: 0, name: 'ser' },
        { x: 0, y: 45, label: 'SRCLK', value: 0, name: 'srclk' },
        { x: 0, y: 70, label: 'RCLK', value: 0, name: 'rclk' },
        { x: 0, y: 95, label: 'SRCLR', value: 1, name: 'srclr' },
        { x: 0, y: 120, label: 'OE', value: 0, name: 'oe' }
      ], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 30, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'shift', color: 'gray' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led_${i}`, type: 'OutPutL', x: 400, y: 20 + i * 40, width: 60, height: 30, label: `Q${i}`, inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: `led_${i}`, color: 'blue' })),
      { id: 't1', type: 'Text', x: 50, y: 350, width: 500, height: 50, label: '555 Shift Register Driver: 2Hz clock shifts HIGH data through the 74HC595.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'shift', startOutputIndex: 0, endInputIndex: 1 }, // SRCLK
      { id: 'c2', startShapeId: 'timer', endShapeId: 'shift', startOutputIndex: 0, endInputIndex: 2 }, // RCLK
      { id: 'c3', startShapeId: 'high', endShapeId: 'shift', startOutputIndex: 0, endInputIndex: 0 }, // SER
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl_${i}`, startShapeId: 'shift', endShapeId: `led_${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '555 SR Latch: Start/Stop Control': {
    fileName: '555 SR Latch',
    shapes: [
      { id: 'sw_start', type: 'PushButton', x: 50, y: 50, width: 80, height: 40, label: 'START', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_start', color: 'gray' },
      { id: 'sw_stop', type: 'ToggleSwitch', x: 50, y: 120, width: 80, height: 40, label: 'STOP', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_stop', color: 'gray' },
      { id: 'timer', type: 'IC555', x: 200, y: 50, width: 100, height: 120, label: '555 Latch', inputs: [{ x: 0, y: 30, label: 'TRIG', value: 1, name: 'trig' }, { x: 0, y: 60, label: 'THR', value: 0, name: 'thr' }, { x: 0, y: 90, label: 'RST', value: 1, name: 'rst' }], outputs: [{ x: 100, y: 60, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'not', type: 'NOT', x: 140, y: 50, width: 40, height: 40, label: 'INV', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 40, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 350, y: 90, width: 60, height: 30, label: 'RUNNING', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '555 SR Latch Mode: START (Trig) sets the output, STOP (Thres) resets it.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_start', endShapeId: 'not', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'not', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 0 }, // TRIG (Active Low)
      { id: 'c3', startShapeId: 'sw_stop', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 1 }, // THRES (Active High)
      { id: 'c4', startShapeId: 'timer', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Gate-Level SR Flip-Flop': {
    fileName: 'SR Flip-Flop (Gates)',
    shapes: [
      { id: 'sw_s', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'SET (S)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_s', color: 'gray' },
      { id: 'sw_r', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'RESET (R)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_r', color: 'gray' },
      { id: 'nor1', type: 'NOR', x: 200, y: 50, width: 80, height: 50, label: 'NOR 1', inputs: [{ x: 0, y: 15, label: 'R', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'Q\'', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q', value: 0, name: 'out_y' }], name: 'nor1', color: 'gray' },
      { id: 'nor2', type: 'NOR', x: 200, y: 140, width: 80, height: 50, label: 'NOR 2', inputs: [{ x: 0, y: 15, label: 'Q', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'S', value: 0, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q\'', value: 1, name: 'out_y' }], name: 'nor2', color: 'gray' },
      { id: 'led_q', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q', color: 'green' },
      { id: 'led_qn', type: 'OutPutL', x: 350, y: 150, width: 60, height: 30, label: 'Q\'', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led_qn', color: 'red' },
      { id: 't1', type: 'Text', x: 50, y: 220, width: 500, height: 50, label: 'SR Flip-Flop (NOR Gates): Cross-coupled NOR gates form a basic latch.\nS=1 sets Q, R=1 resets Q.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_r', endShapeId: 'nor1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_s', endShapeId: 'nor2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'nor1', endShapeId: 'nor2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'nor2', endShapeId: 'nor1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'nor1', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'nor2', endShapeId: 'led_qn', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Gate-Level D Latch': {
    fileName: 'D Latch (Gates)',
    shapes: [
      { id: 'sw_d', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'DATA (D)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_d', color: 'gray' },
      { id: 'sw_en', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'ENABLE (E)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_en', color: 'gray' },
      { id: 'not1', type: 'NOT', x: 140, y: 50, width: 40, height: 40, label: 'INV', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 40, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not1', color: 'gray' },
      { id: 'nand1', type: 'NAND', x: 200, y: 40, width: 80, height: 50, label: 'NAND 1', inputs: [{ x: 0, y: 15, label: 'D', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'E', value: 0, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'X', value: 1, name: 'out_y' }], name: 'nand1', color: 'gray' },
      { id: 'nand2', type: 'NAND', x: 200, y: 130, width: 80, height: 50, label: 'NAND 2', inputs: [{ x: 0, y: 15, label: 'E', value: 0, name: 'in_a' }, { x: 0, y: 35, label: '!D', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Y', value: 1, name: 'out_y' }], name: 'nand2', color: 'gray' },
      { id: 'nand3', type: 'NAND', x: 320, y: 50, width: 80, height: 50, label: 'NAND 3', inputs: [{ x: 0, y: 15, label: 'X', value: 1, name: 'in_a' }, { x: 0, y: 35, label: 'Q\'', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q', value: 0, name: 'out_y' }], name: 'nand3', color: 'gray' },
      { id: 'nand4', type: 'NAND', x: 320, y: 120, width: 80, height: 50, label: 'NAND 4', inputs: [{ x: 0, y: 15, label: 'Q', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'Y', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q\'', value: 1, name: 'out_y' }], name: 'nand4', color: 'gray' },
      { id: 'led_q', type: 'OutPutL', x: 450, y: 60, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 220, width: 500, height: 50, label: 'Gated D Latch (NAND Gates): Data (D) is latched when Enable (E) is HIGH.\nWhen E is LOW, the output Q remains unchanged.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_d', endShapeId: 'nand1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_d', endShapeId: 'not1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'not1', endShapeId: 'nand2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'sw_en', endShapeId: 'nand1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'sw_en', endShapeId: 'nand2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'nand1', endShapeId: 'nand3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'nand2', endShapeId: 'nand4', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c8', startShapeId: 'nand3', endShapeId: 'nand4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c9', startShapeId: 'nand4', endShapeId: 'nand3', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c10', startShapeId: 'nand3', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Gate-Level D Flip-Flop': {
    fileName: 'D Flip-Flop (Gates)',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 150, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'sw_d', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Data (D)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_d', color: 'gray' },
      { id: 'not_d', type: 'NOT', x: 140, y: 50, width: 40, height: 40, label: 'INV D', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 40, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not_d' },
      { id: 'not_clk', type: 'NOT', x: 140, y: 150, width: 40, height: 40, label: 'INV CLK', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 40, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not_clk' },
      // Master Latch
      { id: 'n1', type: 'NAND', x: 220, y: 40, width: 60, height: 40, label: 'M1', inputs: [{ x: 0, y: 10, label: 'D', value: 0, name: 'a' }, { x: 0, y: 30, label: 'C', value: 0, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'n1' },
      { id: 'n2', type: 'NAND', x: 220, y: 100, width: 60, height: 40, label: 'M2', inputs: [{ x: 0, y: 10, label: 'C', value: 0, name: 'a' }, { x: 0, y: 30, label: '!D', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'n2' },
      { id: 'n3', type: 'NAND', x: 300, y: 40, width: 60, height: 40, label: 'M3', inputs: [{ x: 0, y: 10, label: 'X', value: 1, name: 'a' }, { x: 0, y: 30, label: 'MQ\'', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'MQ', value: 0, name: 'y' }], name: 'n3' },
      { id: 'n4', type: 'NAND', x: 300, y: 100, width: 60, height: 40, label: 'M4', inputs: [{ x: 0, y: 10, label: 'MQ', value: 0, name: 'a' }, { x: 0, y: 30, label: 'Y', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'MQ\'', value: 1, name: 'y' }], name: 'n4' },
      // Slave Latch
      { id: 'n5', type: 'NAND', x: 400, y: 40, width: 60, height: 40, label: 'S1', inputs: [{ x: 0, y: 10, label: 'MQ', value: 0, name: 'a' }, { x: 0, y: 30, label: '!C', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'n5' },
      { id: 'n6', type: 'NAND', x: 400, y: 100, width: 60, height: 40, label: 'S2', inputs: [{ x: 0, y: 10, label: '!C', value: 1, name: 'a' }, { x: 0, y: 30, label: 'MQ\'', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'n6' },
      { id: 'n7', type: 'NAND', x: 480, y: 40, width: 60, height: 40, label: 'S3', inputs: [{ x: 0, y: 10, label: 'X', value: 1, name: 'a' }, { x: 0, y: 30, label: 'Q\'', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Q', value: 0, name: 'y' }], name: 'n7' },
      { id: 'n8', type: 'NAND', x: 480, y: 100, width: 60, height: 40, label: 'S4', inputs: [{ x: 0, y: 10, label: 'Q', value: 0, name: 'a' }, { x: 0, y: 30, label: 'Y', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Q\'', value: 1, name: 'y' }], name: 'n8' },
      { id: 'led_q', type: 'OutPutL', x: 580, y: 45, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 650, height: 50, label: 'Master-Slave D Flip-Flop: Composed of two gated latches. The first latch (master) samples\ndata when CLK is HIGH, and the second (slave) transfers it to output when CLK is LOW.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_d', endShapeId: 'not_d', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_d', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'not_d', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'clk', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'clk', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'clk', endShapeId: 'not_clk', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'n1', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'n2', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c9', startShapeId: 'n3', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'n4', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'n3', endShapeId: 'n5', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c12', startShapeId: 'n4', endShapeId: 'n6', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c13', startShapeId: 'not_clk', endShapeId: 'n5', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c14', startShapeId: 'not_clk', endShapeId: 'n6', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c15', startShapeId: 'n5', endShapeId: 'n7', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c16', startShapeId: 'n6', endShapeId: 'n8', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c17', startShapeId: 'n7', endShapeId: 'n8', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c18', startShapeId: 'n8', endShapeId: 'n7', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c19', startShapeId: 'n7', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Gate-Level JK Flip-Flop': {
    fileName: 'JK Flip-Flop (Gates)',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 150, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'sw_j', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'J', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_j', color: 'gray' },
      { id: 'sw_k', type: 'ToggleSwitch', x: 50, y: 250, width: 80, height: 40, label: 'K', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_k', color: 'gray' },
      { id: 'n1', type: 'NAND3', x: 200, y: 50, width: 80, height: 60, label: 'NAND 1', inputs: [{ x: 0, y: 10, label: 'J', value: 0, name: 'in_0' }, { x: 0, y: 30, label: 'CLK', value: 0, name: 'in_1' }, { x: 0, y: 50, label: 'Q\'', value: 1, name: 'in_2' }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'out_y' }], name: 'n1' },
      { id: 'n2', type: 'NAND3', x: 200, y: 230, width: 80, height: 60, label: 'NAND 2', inputs: [{ x: 0, y: 10, label: 'Q', value: 0, name: 'in_0' }, { x: 0, y: 30, label: 'CLK', value: 0, name: 'in_1' }, { x: 0, y: 50, label: 'K', value: 0, name: 'in_2' }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'out_y' }], name: 'n2' },
      { id: 'n3', type: 'NAND', x: 350, y: 80, width: 80, height: 50, label: 'NAND 3', inputs: [{ x: 0, y: 15, label: 'X', value: 1, name: 'in_a' }, { x: 0, y: 35, label: 'Q\'', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q', value: 0, name: 'out_y' }], name: 'n3' },
      { id: 'n4', type: 'NAND', x: 350, y: 210, width: 80, height: 50, label: 'NAND 4', inputs: [{ x: 0, y: 15, label: 'Q', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'Y', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q\'', value: 1, name: 'out_y' }], name: 'n4' },
      { id: 'led_q', type: 'OutPutL', x: 500, y: 90, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 320, width: 600, height: 50, label: 'JK Flip-Flop (NAND Gates): The most versatile flip-flop.\nJ=1, K=1 results in Toggle mode.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_j', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'clk', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'n4', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'n3', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'clk', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c6', startShapeId: 'sw_k', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c7', startShapeId: 'n1', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'n2', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c9', startShapeId: 'n3', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'n4', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'n3', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Gate-Level T Flip-Flop': {
    fileName: 'T Flip-Flop (Gates)',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 150, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'sw_t', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Toggle (T)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_t', color: 'gray' },
      { id: 'n1', type: 'NAND3', x: 200, y: 50, width: 80, height: 60, label: 'NAND 1', inputs: [{ x: 0, y: 10, label: 'T', value: 0, name: 'in_0' }, { x: 0, y: 30, label: 'CLK', value: 0, name: 'in_1' }, { x: 0, y: 50, label: 'Q\'', value: 1, name: 'in_2' }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'out_y' }], name: 'n1' },
      { id: 'n2', type: 'NAND3', x: 200, y: 230, width: 80, height: 60, label: 'NAND 2', inputs: [{ x: 0, y: 10, label: 'Q', value: 0, name: 'in_0' }, { x: 0, y: 30, label: 'CLK', value: 0, name: 'in_1' }, { x: 0, y: 50, label: 'T', value: 0, name: 'in_2' }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'out_y' }], name: 'n2' },
      { id: 'n3', type: 'NAND', x: 350, y: 80, width: 80, height: 50, label: 'NAND 3', inputs: [{ x: 0, y: 15, label: 'X', value: 1, name: 'in_a' }, { x: 0, y: 35, label: 'Q\'', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q', value: 0, name: 'out_y' }], name: 'n3' },
      { id: 'n4', type: 'NAND', x: 350, y: 210, width: 80, height: 50, label: 'NAND 4', inputs: [{ x: 0, y: 15, label: 'Q', value: 0, name: 'in_a' }, { x: 0, y: 35, label: 'Y', value: 1, name: 'in_b' }], outputs: [{ x: 80, y: 25, label: 'Q\'', value: 1, name: 'out_y' }], name: 'n4' },
      { id: 'led_q', type: 'OutPutL', x: 500, y: 90, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 320, width: 600, height: 50, label: 'T Flip-Flop (NAND Gates): A Toggle Flip-Flop built from a JK configuration.\nWhen T is HIGH, the output toggles on each clock pulse.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_t', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'clk', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'n4', endShapeId: 'n1', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'n3', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'clk', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c6', startShapeId: 'sw_t', endShapeId: 'n2', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c7', startShapeId: 'n1', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'n2', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c9', startShapeId: 'n3', endShapeId: 'n4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'n4', endShapeId: 'n3', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'n3', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7400 Series IC Tester': {
    fileName: '7400 Series IC Tester',
    shapes: [
      { id: 't_title', type: 'Text', x: 50, y: 10, width: 1200, height: 40, label: '7400 Series IC Functional Gallery: A comprehensive test bench for all 74-series integrated circuits.', inputs: [], outputs: [], name: 't_title', color: '#eab308', font: '20px Orbitron' },
      
      // Row 1: Basic Quad Gates
      { id: '7400_ic', type: 'IC7400', x: 50, y: 100, width: 120, height: 180, label: '7400 NAND', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${Math.floor(i/2)+1}${i%2===0?'A':'B'}`,value:0,name:`in_${i}`})), outputs: Array.from({length:4}, (_,i)=>({x:120,y:25+i*40,label:`${i+1}Y`,value:1,name:`out_${i}`})), name: '7400_ic' },
      { id: '7400_s1', type: 'ToggleSwitch', x: -50, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7400_s1' },
      { id: '7400_s2', type: 'ToggleSwitch', x: -50, y: 135, width: 60, height: 30, label: '1B', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7400_s2' },
      { id: '7400_l1', type: 'OutPutL', x: 180, y: 125, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7400_l1' },

      { id: '7402_ic', type: 'IC7402', x: 300, y: 100, width: 120, height: 180, label: '7402 NOR', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${Math.floor(i/2)+1}${i%2===0?'A':'B'}`,value:0,name:`in_${i}`})), outputs: Array.from({length:4}, (_,i)=>({x:120,y:25+i*40,label:`${i+1}Y`,value:1,name:`out_${i}`})), name: '7402_ic' },
      { id: '7402_s1', type: 'ToggleSwitch', x: 200, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7402_s1' },
      { id: '7402_s2', type: 'ToggleSwitch', x: 200, y: 135, width: 60, height: 30, label: '1B', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7402_s2' },
      { id: '7402_l1', type: 'OutPutL', x: 430, y: 125, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7402_l1' },

      { id: '7404_ic', type: 'IC7404', x: 550, y: 100, width: 120, height: 180, label: '7404 NOT', inputs: Array.from({length:6}, (_,i)=>({x:0,y:15+i*25,label:`${i+1}A`,value:0,name:`in_${i}`})), outputs: Array.from({length:6}, (_,i)=>({x:120,y:15+i*25,label:`${i+1}Y`,value:1,name:`out_${i}`})), name: '7404_ic' },
      { id: '7404_s1', type: 'ToggleSwitch', x: 450, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7404_s1' },
      { id: '7404_l1', type: 'OutPutL', x: 680, y: 115, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7404_l1' },

      { id: '7408_ic', type: 'IC7408', x: 800, y: 100, width: 120, height: 180, label: '7408 AND', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${Math.floor(i/2)+1}${i%2===0?'A':'B'}`,value:0,name:`in_${i}`})), outputs: Array.from({length:4}, (_,i)=>({x:120,y:25+i*40,label:`${i+1}Y`,value:0,name:`out_${i}`})), name: '7408_ic' },
      { id: '7408_s1', type: 'ToggleSwitch', x: 700, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7408_s1' },
      { id: '7408_s2', type: 'ToggleSwitch', x: 700, y: 135, width: 60, height: 30, label: '1B', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '7408_s2' },
      { id: '7408_l1', type: 'OutPutL', x: 930, y: 125, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:0,name:'in'}], outputs: [], name: '7408_l1' },
      
      { id: '7432_ic', type: 'IC7432', x: 1050, y: 100, width: 120, height: 180, label: '7432 OR', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${Math.floor(i/2)+1}${i%2===0?'A':'B'}`,value:0,name:`in_${i}`})), outputs: Array.from({length:4}, (_,i)=>({x:120,y:25+i*40,label:`${i+1}Y`,value:0,name:`out_${i}`})), name: '7432_ic' },
      { id: '7432_s1', type: 'ToggleSwitch', x: 950, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '7432_s1' },
      { id: '7432_l1', type: 'OutPutL', x: 1180, y: 125, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7432_l1' },

      { id: '7486_ic', type: 'IC7486', x: 1300, y: 100, width: 120, height: 180, label: '7486 XOR', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${Math.floor(i/2)+1}${i%2===0?'A':'B'}`,value:0,name:`in_${i}`})), outputs: Array.from({length:4}, (_,i)=>({x:120,y:25+i*40,label:`${i+1}Y`,value:0,name:`out_${i}`})), name: '7486_ic' },
      { id: '7486_s1', type: 'ToggleSwitch', x: 1200, y: 115, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '7486_s1' },
      { id: '7486_l1', type: 'OutPutL', x: 1430, y: 125, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7486_l1' },

      // Row 2: Multi-input & Decoders
      { id: '7410_ic', type: 'IC7410', x: 50, y: 400, width: 120, height: 200, label: '7410 3-NAND', inputs: Array.from({length:9}, (_,i)=>({x:0,y:15+i*20,label:`${i+1}`,value:0,name:`in_${i}`})), outputs: Array.from({length:3}, (_,i)=>({x:120,y:35+i*60,label:`${i+1}Y`,value:1,name:`out_${i}`})), name: '7410_ic' },
      { id: '7410_s1', type: 'ToggleSwitch', x: -50, y: 415, width: 60, height: 30, label: '1A', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '7410_s1' },
      { id: '7410_s2', type: 'ToggleSwitch', x: -50, y: 435, width: 60, height: 30, label: '1B', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '7410_s2' },
      { id: '7410_s3', type: 'ToggleSwitch', x: -50, y: 455, width: 60, height: 30, label: '1C', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '7410_s3' },
      { id: '7410_l1', type: 'OutPutL', x: 180, y: 435, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:0,name:'in'}], outputs: [], name: '7410_l1' },

      { id: '7420_ic', type: 'IC7420', x: 300, y: 400, width: 120, height: 180, label: '7420 4-NAND', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${i+1}`,value:0,name:`in_${i}`})), outputs: Array.from({length:2}, (_,i)=>({x:120,y:45+i*80,label:`${i+1}Y`,value:1,name:`out_${i}`})), name: '7420_ic' },
      { id: '7420_l1', type: 'OutPutL', x: 430, y: 445, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7420_l1' },

      { id: '7430_ic', type: 'IC7430', x: 550, y: 400, width: 120, height: 180, label: '7430 8-NAND', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`${i+1}`,value:0,name:`in_${i}`})), outputs: [{x:120,y:85,label:'Y',value:1,name:'out_y'}], name: '7430_ic' },
      { id: '7430_l1', type: 'OutPutL', x: 680, y: 485, width: 60, height: 30, label: 'Y', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7430_l1' },

      { id: '7447_ic', type: 'IC7447', x: 800, y: 400, width: 120, height: 220, label: '7447 BCD-7S', inputs: [{x:0,y:15,label:'A',value:0,name:'a'},{x:0,y:40,label:'B',value:0,name:'b'},{x:0,y:65,label:'C',value:0,name:'c'},{x:0,y:90,label:'D',value:0,name:'d'}], outputs: Array.from({length:7}, (_,i)=>({x:120,y:15+i*25,label:String.fromCharCode(97+i),value:0,name:`out_${i}`})), name: '7447_ic' },
      { id: '7447_disp', type: 'Display', x: 950, y: 400, width: 100, height: 220, label: '7-Seg', inputs: Array.from({length:7}, (_,i)=>({x:0,y:10+i*25,label:String.fromCharCode(65+i),value:0,name:`seg_${i}`})), outputs: [], name: '7447_disp' },

      { id: '7445_ic', type: 'IC7445', x: 1100, y: 400, width: 120, height: 280, label: '7445 BCD-Dec', inputs: [{x:0,y:15,label:'A',value:0,name:'a'},{x:0,y:40,label:'B',value:0,name:'b'},{x:0,y:65,label:'C',value:0,name:'c'},{x:0,y:90,label:'D',value:0,name:'d'}], outputs: Array.from({length:10}, (_,i)=>({x:120,y:15+i*25,label:`Y${i}`,value:1,name:`y${i}`})), name: '7445_ic' },
      { id: '7445_l0', type: 'OutPutL', x: 1230, y: 415, width: 40, height: 20, label: 'Y0', inputs: [{x:20,y:10,label:'In',value:1,name:'in'}], outputs: [], name: '7445_l0' },

      // Row 3: Counters & Mux
      { id: '7490_ic', type: 'IC7490', x: 50, y: 700, width: 120, height: 180, label: '7490 Decade', inputs: [{x:0,y:15,label:'CP0',value:0,name:'cp0'},{x:0,y:40,label:'CP1',value:0,name:'cp1'},{x:0,y:65,label:'MR1',value:0,name:'mr1'},{x:0,y:90,label:'MR2',value:0,name:'mr2'},{x:0,y:115,label:'MS1',value:0,name:'ms1'},{x:0,y:140,label:'MS2',value:0,name:'ms2'}], outputs: Array.from({length:4}, (_,i)=>({x:120,y:15+i*25,label:`Q${i}`,value:0,name:`q${i}`})), name: '7490_ic' },
      { id: '7490_clk', type: 'Clock', x: -50, y: 715, width: 60, height: 30, label: 'CLK', inputs: [], outputs: [{x:50,y:15,label:'CLK',value:0,name:'clk'}], name: '7490_clk', frequency: 2 },
      { id: '7490_l0', type: 'OutPutL', x: 180, y: 715, width: 40, height: 20, label: 'Q0', inputs: [{x:20,y:10,label:'In',value:0,name:'in'}], outputs: [], name: '7490_l0' },

      { id: '74138_ic', type: 'IC74138', x: 300, y: 700, width: 120, height: 240, label: '74138 Decoder', inputs: [{x:0,y:20,label:'A',value:0,name:'a'},{x:0,y:45,label:'B',value:0,name:'b'},{x:0,y:70,label:'C',value:0,name:'c'},{x:0,y:95,label:'G1',value:1,name:'g1'},{x:0,y:120,label:'G2A',value:0,name:'g2a'},{x:0,y:145,label:'G2B',value:0,name:'g2b'}], outputs: Array.from({length:8}, (_,i)=>({x:120,y:15+i*25,label:`Y${i}`,value:1,name:`y${i}`})), name: '74138_ic' },
      { id: '74138_l0', type: 'OutPutL', x: 430, y: 715, width: 40, height: 20, label: 'Y0', inputs: [{x:20,y:10,label:'In',value:1,name:'in'}], outputs: [], name: '74138_l0' },

      { id: '74151_ic', type: 'IC74151', x: 550, y: 700, width: 120, height: 280, label: '74151 Mux', inputs: Array.from({length:8}, (_,i)=>({x:0,y:15+i*20,label:`D${i}`,value:i%2,name:`d${i}`})).concat([{x:0,y:180,label:'A',value:0,name:'a'},{x:0,y:200,label:'B',value:0,name:'b'},{x:0,y:220,label:'C',value:0,name:'c'},{x:0,y:245,label:'S',value:0,name:'strobe'}]), outputs: [{x:120,y:100,label:'Y',value:0,name:'y'},{x:120,y:130,label:'W',value:1,name:'w'}], name: '74151_ic' },
      { id: '74151_l1', type: 'OutPutL', x: 680, y: 800, width: 60, height: 30, label: 'Y', inputs: [{x:30,y:15,label:'In',value:0,name:'in'}], outputs: [], name: '74151_l1' },

      { id: '74153_ic', type: 'IC74153', x: 1050, y: 700, width: 120, height: 240, label: '74153 Dual Mux', inputs: Array.from({length:4}, (_,i)=>({x:0,y:15+i*20,label:`1D${i}`,value:i%2,name:`1d${i}`})).concat([{x:0,y:100,label:'A',value:0,name:'a'},{x:0,y:120,label:'B',value:0,name:'b'},{x:0,y:140,label:'1G',value:0,name:'1g'}]), outputs: [{x:120,y:60,label:'1Y',value:0,name:'1y'}], name: '74153_ic' },
      { id: '74153_l1', type: 'OutPutL', x: 1180, y: 760, width: 60, height: 30, label: '1Y', inputs: [{x:30,y:15,label:'In',value:0,name:'in'}], outputs: [], name: '74153_l1' },

      { id: '74161_ic', type: 'IC74161', x: 800, y: 700, width: 120, height: 220, label: '74161 Counter', inputs: [{x:0,y:15,label:'CLK',value:0,name:'clk'},{x:0,y:35,label:'CLR',value:1,name:'clr'},{x:0,y:55,label:'LD',value:1,name:'ld'},{x:0,y:75,label:'ENP',value:1,name:'enp'},{x:0,y:95,label:'ENT',value:1,name:'ent'},{x:0,y:115,label:'D0',value:0,name:'d0'},{x:0,y:135,label:'D1',value:0,name:'d1'},{x:0,y:155,label:'D2',value:0,name:'d2'},{x:0,y:175,label:'D3',value:0,name:'d3'}], outputs: [{x:120,y:25,label:'Q0',value:0,name:'q0'},{x:120,y:50,label:'Q1',value:0,name:'q1'},{x:120,y:75,label:'Q2',value:0,name:'q2'},{x:120,y:100,label:'Q3',value:0,name:'q3'},{x:120,y:130,label:'RCO',value:0,name:'rco'}], name: '74161_ic' },
      { id: '74161_clk', type: 'Clock', x: 700, y: 715, width: 60, height: 30, label: 'CLK', inputs: [], outputs: [{x:50,y:15,label:'CLK',value:0,name:'clk'}], name: '74161_clk', frequency: 1 },

      // Row 4: Advanced & Interface
      { id: '7485_ic', type: 'IC7485', x: 50, y: 1050, width: 120, height: 260, label: '7485 Comp', inputs: Array.from({length:4}, (_,i)=>({x:0,y:15+i*20,label:`A${i}`,value:0,name:`a${i}`})).concat(Array.from({length:4}, (_,i)=>({x:0,y:105+i*20,label:`B${i}`,value:0,name:`b${i}`})), [{x:0,y:185,label:'I<',value:0,name:'lt'},{x:0,y:205,label:'I=',value:1,name:'eq'},{x:0,y:225,label:'I>',value:0,name:'gt'}]), outputs: [{x:120,y:50,label:'A<B',value:0,name:'altb'},{x:120,y:100,label:'A=B',value:1,name:'aeqb'},{x:120,y:150,label:'A>B',value:0,name:'agtb'}], name: '7485_ic' },
      { id: '7485_l1', type: 'OutPutL', x: 180, y: 1150, width: 60, height: 30, label: 'A=B', inputs: [{x:30,y:15,label:'In',value:1,name:'in'}], outputs: [], name: '7485_l1' },

      { id: '74181_ic', type: 'IC74181', x: 300, y: 1050, width: 140, height: 300, label: '74181 ALU', inputs: [{x:0,y:20,label:'A',value:0,name:'a'},{x:0,y:60,label:'B',value:0,name:'b'},{x:0,y:100,label:'S',value:0,name:'s'},{x:0,y:140,label:'M',value:0,name:'m'},{x:0,y:180,label:'Cn',value:1,name:'cn'}], outputs: [{x:140,y:40,label:'F',value:0,name:'f'},{x:140,y:80,label:'Cn+4',value:0,name:'cn4'},{x:140,y:120,label:'A=B',value:0,name:'aeqb'}], name: '74181_ic' },
      
      { id: '74595_ic', type: 'IC74HC595', x: 550, y: 1050, width: 120, height: 200, label: '74HC595 SR', inputs: [{x:0,y:15,label:'DS',value:0,name:'ds'},{x:0,y:35,label:'SHCP',value:0,name:'shcp'},{x:0,y:55,label:'STCP',value:0,name:'stcp'},{x:0,y:75,label:'OE',value:0,name:'oe'},{x:0,y:95,label:'MR',value:1,name:'mr'}], outputs: Array.from({length:8}, (_,i)=>({x:120,y:15+i*20,label:`Q${i}`,value:0,name:`q${i}`})), name: '74595_ic' },
      { id: '74595_ds', type: 'ToggleSwitch', x: 450, y: 1065, width: 60, height: 30, label: 'Data', inputs: [], outputs: [{x:50,y:15,label:'Out',value:1,name:'out'}], name: '74595_ds' },
      { id: '74595_sh', type: 'PushButton', x: 450, y: 1100, width: 60, height: 30, label: 'Shift', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '74595_sh' },
      { id: '74595_st', type: 'PushButton', x: 450, y: 1135, width: 60, height: 30, label: 'Latch', inputs: [], outputs: [{x:50,y:15,label:'Out',value:0,name:'out'}], name: '74595_st' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: '7400_s1', endShapeId: '7400_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: '7400_s2', endShapeId: '7400_ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: '7400_ic', endShapeId: '7400_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: '7402_s1', endShapeId: '7402_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: '7402_s2', endShapeId: '7402_ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c6', startShapeId: '7402_ic', endShapeId: '7402_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: '7404_s1', endShapeId: '7404_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: '7404_ic', endShapeId: '7404_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c9', startShapeId: '7408_s1', endShapeId: '7408_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: '7408_s2', endShapeId: '7408_ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c11', startShapeId: '7408_ic', endShapeId: '7408_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c11_1', startShapeId: '7432_s1', endShapeId: '7432_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c11_2', startShapeId: '7432_ic', endShapeId: '7432_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c11_3', startShapeId: '7486_s1', endShapeId: '7486_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c11_4', startShapeId: '7486_ic', endShapeId: '7486_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c12', startShapeId: '7410_s1', endShapeId: '7410_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c13', startShapeId: '7410_s2', endShapeId: '7410_ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c14', startShapeId: '7410_s3', endShapeId: '7410_ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c15', startShapeId: '7410_ic', endShapeId: '7410_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c16', startShapeId: '7420_ic', endShapeId: '7420_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c17', startShapeId: '7430_ic', endShapeId: '7430_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c18', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c19', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c20', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c21', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c22', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 4, endInputIndex: 4 },
      { id: 'c23', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 5, endInputIndex: 5 },
      { id: 'c24', startShapeId: '7447_ic', endShapeId: '7447_disp', startOutputIndex: 6, endInputIndex: 6 },
      { id: 'c24_1', startShapeId: '7445_ic', endShapeId: '7445_l0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c25', startShapeId: '7490_clk', endShapeId: '7490_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c26', startShapeId: '7490_ic', endShapeId: '7490_l0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c27', startShapeId: '74138_ic', endShapeId: '74138_l0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c28', startShapeId: '74151_ic', endShapeId: '74151_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c28_1', startShapeId: '74153_ic', endShapeId: '74153_l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c29', startShapeId: '74161_clk', endShapeId: '74161_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c30', startShapeId: '7485_ic', endShapeId: '7485_l1', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c31', startShapeId: '74595_ds', endShapeId: '74595_ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c32', startShapeId: '74595_sh', endShapeId: '74595_ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c33', startShapeId: '74595_st', endShapeId: '74595_ic', startOutputIndex: 0, endInputIndex: 2 },
    ]
  },
  'MCU 4-Digit Display Controller': {
    fileName: 'MCU 4-Digit',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 100, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'clk', type: 'Clock', x: 20, y: 70, width: 60, height: 30, label: 'Clock', inputs: [], outputs: [{ x: 50, y: 15, label: 'CLK', value: 1, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'disp', type: 'Display4Digit', x: 400, y: 50, width: 240, height: 100, label: '4-Digit Display', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 0, y: 10 + i * 15, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'high', type: 'HighConstant', x: 300, y: 200, width: 80, height: 40, label: 'Digit 1 EN', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU 4-Digit Display Controller: The ATmega328P drives a 4-digit 7-segment display. It cycles through numbers on the first digit.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 0 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `c_seg_${i}`, startShapeId: 'mcu', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
      { id: 'c_en', startShapeId: 'high', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 8 },
    ]
  },
  'MCU Smart Security System': {
    fileName: 'MCU Security',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 200, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 100, height: 50, label: 'Door Sensor', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw1', color: 'gray' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 180, width: 100, height: 50, label: 'Window Sensor', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw2', color: 'gray' },
      { id: 'buzz', type: 'Buzzer', x: 400, y: 50, width: 80, height: 80, label: 'Alarm', inputs: [{ x: 0, y: 40, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'buzz', color: 'gray' },
      { id: 'oled', type: 'OLED_Display', x: 400, y: 150, width: 150, height: 80, label: 'Status', inputs: [{ x: 0, y: 40, label: 'Signal', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU Smart Security System: Monitors sensors. If triggered, the MCU activates the alarm and updates the status panel.', inputs: [], outputs: [], name: 'desc', color: '#f87171', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_sw1', startShapeId: 'sw1', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_sw2', startShapeId: 'sw2', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_buzz', startShapeId: 'mcu', endShapeId: 'buzz', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_oled', startShapeId: 'mcu', endShapeId: 'oled', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  'MCU Mood Light Controller': {
    fileName: 'MCU Mood Light',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 200, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'btn', type: 'PushButton', x: 50, y: 150, width: 100, height: 50, label: 'Change Color', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'btn', color: 'gray' },
      { id: 'rgb', type: 'RGB_LED', x: 400, y: 100, width: 80, height: 80, label: 'Mood LED', inputs: [{ x: 0, y: 10, label: 'R', value: 0, name: 'r' }, { x: 0, y: 30, label: 'G', value: 0, name: 'g' }, { x: 0, y: 50, label: 'B', value: 0, name: 'b' }], outputs: [], name: 'rgb', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU Mood Light Controller: Cycles through different colors on an RGB LED when the button is pressed.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_btn', startShapeId: 'btn', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_r', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_g', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_b', startShapeId: 'mcu', endShapeId: 'rgb', startOutputIndex: 2, endInputIndex: 2 },
    ]
  },
  'MCU Motor Speed Monitor': {
    fileName: 'MCU Motor Monitor',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 200, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Encoder', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 5 },
      { id: 'motor', type: 'Motor', x: 400, y: 50, width: 100, height: 100, label: 'DC Motor', inputs: [{ x: 0, y: 50, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor', color: 'gray' },
      { id: 'oled', type: 'OLED_Display', x: 400, y: 180, width: 150, height: 80, label: 'RPM Display', inputs: [{ x: 0, y: 40, label: 'Signal', value: 0, name: 'sig' }], outputs: [], name: 'oled', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU Motor Speed Monitor: Measures encoder frequency and controls motor speed while displaying status.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_motor', startShapeId: 'mcu', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_oled', startShapeId: 'mcu', endShapeId: 'oled', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  'MCU Multi-Gate Logic Lab': {
    fileName: 'MCU Logic Lab',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 300, y: 50, width: 140, height: 280, label: 'ATmega328P', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: Array.from({ length: 8 }, (_, i) => ({ x: 140, y: 15 + i * 25, label: `PB${i}`, value: 0, name: `pb${i}` })), name: 'mcu', color: 'gray' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'and', type: 'AND', x: 150, y: 75, width: 80, height: 50, label: 'AND', inputs: [{ x: 0, y: 15, label: 'A', value: 0, name: 'a' }, { x: 0, y: 35, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 80, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and' },
      { id: 'led', type: 'OutPutL', x: 500, y: 100, width: 60, height: 30, label: 'Result', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'MCU Multi-Gate Logic Lab: The MCU acts as a central processing unit for external logic gate signals.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_a', startShapeId: 'sw1', endShapeId: 'and', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_b', startShapeId: 'sw2', endShapeId: 'and', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_and', startShapeId: 'and', endShapeId: 'mcu', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_led', startShapeId: 'mcu', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Hexadecimal Up-Counter': {
    fileName: 'Hex Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 1 },
      { id: '74161', type: 'IC74161', x: 200, y: 50, width: 120, height: 220, label: '74161 Counter', inputs: [{ x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' }, { x: 0, y: 35, label: 'CLR', value: 1, name: 'clr' }, { x: 0, y: 55, label: 'LD', value: 1, name: 'ld' }, { x: 0, y: 75, label: 'ENP', value: 1, name: 'enp' }, { x: 0, y: 95, label: 'ENT', value: 1, name: 'ent' }, { x: 0, y: 115, label: 'D0', value: 0, name: 'd0' }, { x: 0, y: 135, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 155, label: 'D2', value: 0, name: 'd2' }, { x: 0, y: 175, label: 'D3', value: 0, name: 'd3' }], outputs: [{ x: 120, y: 25, label: 'Q0', value: 0, name: 'q0' }, { x: 120, y: 65, label: 'Q1', value: 0, name: 'q1' }, { x: 120, y: 105, label: 'Q2', value: 0, name: 'q2' }, { x: 120, y: 145, label: 'Q3', value: 0, name: 'q3' }, { x: 120, y: 185, label: 'RCO', value: 0, name: 'rco' }], name: '74161' },
      { id: 'disp', type: 'DisplayBCD', x: 400, y: 60, width: 120, height: 200, label: 'Hex Display', inputs: [{ x: 0, y: 15, label: 'D0', value: 0, name: 'd0' }, { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' }, { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' }], outputs: [], name: 'disp' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Hexadecimal Up-Counter: A 74161 4-bit synchronous counter cycles through 0-F, displayed on a 4-bit 7-segment display.', inputs: [], outputs: [], name: 'desc', color: '#fbbf24', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: '74161', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: '74161', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: '74161', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c4', startShapeId: '74161', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c5', startShapeId: '74161', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'Decade Counter (0-9)': {
    fileName: 'Decade Counter',
    shapes: [
      { id: '7490', type: 'IC7490', x: 250, y: 50, width: 120, height: 180, label: '7490 Decade', inputs: [
        { x: 0, y: 15, label: 'CP0', value: 0, name: 'cp0' },
        { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' },
        { x: 0, y: 65, label: 'MR1', value: 0, name: 'mr1' },
        { x: 0, y: 90, label: 'MR2', value: 0, name: 'mr2' },
        { x: 0, y: 115, label: 'MS1', value: 0, name: 'ms1' },
        { x: 0, y: 140, label: 'MS2', value: 0, name: 'ms2' }
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' }
      ], name: '7490', state: { q0: 0, q123: 0 } },
      { id: 'disp', type: 'DisplayBCD', x: 420, y: 40, width: 120, height: 200, label: 'BCD Display', inputs: [
        { x: 0, y: 15, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' }
      ], outputs: [], name: 'disp' },
      { id: '555', type: 'IC555', x: 100, y: 100, width: 100, height: 80, label: '555 Astable', inputs: [
        { x: 0, y: 20, label: 'TRIG', value: 0, name: 'trig' },
        { x: 0, y: 40, label: 'THRES', value: 0, name: 'thres' },
        { x: 0, y: 60, label: 'RESET', value: 1, name: 'reset' }
      ], outputs: [{ x: 100, y: 40, label: 'OUT', value: 0, name: 'out' }], name: '555', frequency: 1, mode: 'astable' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Decade Counter (0-9): A 7490 asynchronous counter configured for BCD counting (0-9). The 555 timer provides the clock pulses.', inputs: [], outputs: [], name: 'desc', color: '#60a5fa', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_q0_cp1', startShapeId: '7490', endShapeId: '7490', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_555_cp0', startShapeId: '555', endShapeId: '7490', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q0_d0', startShapeId: '7490', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q1_d1', startShapeId: '7490', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_q2_d2', startShapeId: '7490', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_q3_d3', startShapeId: '7490', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'Priority Encoder Lab': {
    fileName: 'Priority Encoder',
    shapes: [
      { id: '74147', type: 'IC74147', x: 200, y: 50, width: 120, height: 220, label: '74147 Encoder', inputs: Array.from({ length: 9 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i + 1}`, value: 1, name: `in_${i + 1}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: `Y${i}`, value: 1, name: `out_${i}` })), name: '74147' },
      { id: 'disp', type: 'DisplayBCD', x: 400, y: 60, width: 120, height: 200, label: 'Result', inputs: [{ x: 0, y: 15, label: 'D0', value: 0, name: 'd0' }, { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' }, { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' }], outputs: [], name: 'disp' },
      { id: 'sw1', type: 'PushButton', x: 50, y: 50, width: 80, height: 30, label: 'Input 9', inputs: [], outputs: [{ x: 70, y: 15, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'PushButton', x: 50, y: 100, width: 80, height: 30, label: 'Input 5', inputs: [], outputs: [{ x: 70, y: 15, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'not1', type: 'IC7404', x: 140, y: 50, width: 40, height: 100, label: 'Inverters', inputs: [{ x: 0, y: 15, label: '1A', value: 0, name: '1a' }, { x: 0, y: 40, label: '2A', value: 0, name: '2a' }], outputs: [{ x: 40, y: 15, label: '1Y', value: 1, name: '1y' }, { x: 40, y: 40, label: '2Y', value: 1, name: '2y' }], name: 'not1' },
      { id: 'not2', type: 'IC7404', x: 340, y: 50, width: 40, height: 150, label: 'Out Inv', inputs: [{ x: 0, y: 15, label: '1A', value: 1, name: '1a' }, { x: 0, y: 40, label: '2A', value: 1, name: '2a' }, { x: 0, y: 65, label: '3A', value: 1, name: '3a' }, { x: 0, y: 90, label: '4A', value: 1, name: '4a' }], outputs: [{ x: 40, y: 15, label: '1Y', value: 0, name: '1y' }, { x: 40, y: 40, label: '2Y', value: 0, name: '2y' }, { x: 40, y: 65, label: '3Y', value: 0, name: '3y' }, { x: 40, y: 90, label: '4Y', value: 0, name: '4y' }], name: 'not2' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Priority Encoder Lab: Uses a 74147 to encode the highest active input. Inverters are used to handle active-low signals.', inputs: [], outputs: [], name: 'desc', color: '#f472b6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'not1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'not1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'not1', endShapeId: '74147', startOutputIndex: 0, endInputIndex: 8 }, // I9
      { id: 'c4', startShapeId: 'not1', endShapeId: '74147', startOutputIndex: 1, endInputIndex: 4 }, // I5
      { id: 'c5', startShapeId: '74147', endShapeId: 'not2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: '74147', endShapeId: 'not2', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c7', startShapeId: '74147', endShapeId: 'not2', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c8', startShapeId: '74147', endShapeId: 'not2', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c9', startShapeId: 'not2', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'not2', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'not2', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c12', startShapeId: 'not2', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'ALU Arithmetic Lab': {
    fileName: 'ALU Lab',
    shapes: [
      { id: '74181', type: 'IC74181', x: 250, y: 50, width: 140, height: 300, label: '74181 ALU', inputs: [{ x: 0, y: 20, label: 'A', value: 0, name: 'a' }, { x: 0, y: 60, label: 'B', value: 0, name: 'b' }, { x: 0, y: 100, label: 'S', value: 0, name: 's' }, { x: 0, y: 140, label: 'M', value: 0, name: 'm' }, { x: 0, y: 180, label: 'Cn', value: 1, name: 'cn' }], outputs: [{ x: 140, y: 40, label: 'F', value: 0, name: 'f' }, { x: 140, y: 80, label: 'Cn+4', value: 0, name: 'cn4' }, { x: 140, y: 120, label: 'A=B', value: 0, name: 'aeqb' }], name: '74181' },
      { id: 'sw_a', type: 'ToggleSwitch', x: 50, y: 50, width: 100, height: 50, label: 'Input A', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 1, name: 'out' }], name: 'sw_a' },
      { id: 'sw_b', type: 'ToggleSwitch', x: 50, y: 120, width: 100, height: 50, label: 'Input B', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 1, name: 'out' }], name: 'sw_b' },
      { id: 'disp', type: 'DisplayBCD', x: 450, y: 100, width: 120, height: 200, label: 'ALU Result', inputs: [{ x: 0, y: 15, label: 'D0', value: 0, name: 'd0' }, { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' }, { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' }], outputs: [], name: 'disp' },
      { id: 't1', type: 'Text', x: 50, y: 380, width: 600, height: 50, label: 'ALU Arithmetic Lab: Demonstrates 4-bit addition using the 74181 ALU. The result is displayed in Hex.', inputs: [], outputs: [], name: 'desc', color: '#34d399', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_a', endShapeId: '74181', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_b', endShapeId: '74181', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: '74181', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      // Note: 74181 simulation in App.tsx is simplified, usually just outputs 'a + b' or similar
    ]
  },
  'Shift Register Monitor': {
    fileName: 'SR Monitor',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Shift CLK', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 2 },
      { id: 'data', type: 'ToggleSwitch', x: 50, y: 160, width: 100, height: 50, label: 'Serial Data', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 1, name: 'out' }], name: 'data' },
      { id: '74595', type: 'IC74HC595', x: 250, y: 50, width: 120, height: 200, label: '74HC595', inputs: [{ x: 0, y: 15, label: 'DS', value: 0, name: 'ds' }, { x: 0, y: 35, label: 'SHCP', value: 0, name: 'shcp' }, { x: 0, y: 55, label: 'STCP', value: 0, name: 'stcp' }, { x: 0, y: 75, label: 'OE', value: 0, name: 'oe' }, { x: 0, y: 95, label: 'MR', value: 1, name: 'mr' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: '74595' },
      { id: 'disp', type: 'DisplayBCD', x: 450, y: 50, width: 120, height: 200, label: 'Hex Monitor', inputs: [{ x: 0, y: 15, label: 'D0', value: 0, name: 'd0' }, { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' }, { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' }, { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' }], outputs: [], name: 'disp' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Shift Register Monitor: Visualizes the first 4 bits of a 74HC595 shift register as a Hex digit.', inputs: [], outputs: [], name: 'desc', color: '#a78bfa', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: '74595', startOutputIndex: 0, endInputIndex: 1 }, // SHCP
      { id: 'c2', startShapeId: 'clk', endShapeId: '74595', startOutputIndex: 0, endInputIndex: 2 }, // STCP (latch with shift)
      { id: 'c3', startShapeId: 'data', endShapeId: '74595', startOutputIndex: 0, endInputIndex: 0 }, // DS
      { id: 'c4', startShapeId: '74595', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: '74595', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c6', startShapeId: '74595', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c7', startShapeId: '74595', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'Logic Lab: AND Family': {
    fileName: 'AND Lab',
    shapes: [
      { id: 'and2', type: 'AND', x: 200, y: 50, width: 100, height: 50, label: 'AND-2', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and2' },
      { id: 'and3', type: 'AND3', x: 200, y: 120, width: 100, height: 50, label: 'AND-3', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 25, label: 'B', value: 0, name: 'b' }, { x: 0, y: 40, label: 'C', value: 0, name: 'c' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and3' },
      { id: 'and4', type: 'AND4', x: 200, y: 190, width: 100, height: 50, label: 'AND-4', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 18, label: 'B', value: 0, name: 'b' }, { x: 0, y: 32, label: 'C', value: 0, name: 'c' }, { x: 0, y: 45, label: 'D', value: 0, name: 'd' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and4' },
      { id: 'and5', type: 'AND5', x: 200, y: 260, width: 100, height: 50, label: 'AND-5', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 15, label: 'B', value: 0, name: 'b' }, { x: 0, y: 25, label: 'C', value: 0, name: 'c' }, { x: 0, y: 35, label: 'D', value: 0, name: 'd' }, { x: 0, y: 45, label: 'E', value: 0, name: 'e' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and5' },
      { id: 'sw_h', type: 'HighConstant', x: 50, y: 150, width: 80, height: 40, label: 'Logic 1', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'sw_h' },
      { id: 'l2', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'Y2', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l2' },
      { id: 'l3', type: 'OutPutL', x: 350, y: 130, width: 60, height: 30, label: 'Y3', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l3' },
      { id: 'l4', type: 'OutPutL', x: 350, y: 200, width: 60, height: 30, label: 'Y4', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l4' },
      { id: 'l5', type: 'OutPutL', x: 350, y: 270, width: 60, height: 30, label: 'Y5', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l5' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Logic Lab - AND Family: Demonstrates AND gates with 2, 3, 4, and 5 inputs. All inputs must be HIGH for the output to be HIGH.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_h', endShapeId: 'and2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_h', endShapeId: 'and2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'sw_h', endShapeId: 'and3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'sw_h', endShapeId: 'and3', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'sw_h', endShapeId: 'and3', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'and2', endShapeId: 'l2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'and3', endShapeId: 'l3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'and4', endShapeId: 'l4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c9', startShapeId: 'and5', endShapeId: 'l5', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Logic Lab: OR Family': {
    fileName: 'OR Lab',
    shapes: [
      { id: 'or2', type: 'OR', x: 200, y: 50, width: 100, height: 50, label: 'OR-2', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'or2' },
      { id: 'or3', type: 'OR3', x: 200, y: 120, width: 100, height: 50, label: 'OR-3', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 25, label: 'B', value: 0, name: 'b' }, { x: 0, y: 40, label: 'C', value: 0, name: 'c' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'or3' },
      { id: 'or4', type: 'OR4', x: 200, y: 190, width: 100, height: 50, label: 'OR-4', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 18, label: 'B', value: 0, name: 'b' }, { x: 0, y: 32, label: 'C', value: 0, name: 'c' }, { x: 0, y: 45, label: 'D', value: 0, name: 'd' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'or4' },
      { id: 'or5', type: 'OR5', x: 200, y: 260, width: 100, height: 50, label: 'OR-5', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 15, label: 'B', value: 0, name: 'b' }, { x: 0, y: 25, label: 'C', value: 0, name: 'c' }, { x: 0, y: 35, label: 'D', value: 0, name: 'd' }, { x: 0, y: 45, label: 'E', value: 0, name: 'e' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'or5' },
      { id: 'sw_a', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw_a' },
      { id: 'l2', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'Y2', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l2' },
      { id: 'l3', type: 'OutPutL', x: 350, y: 130, width: 60, height: 30, label: 'Y3', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l3' },
      { id: 'l4', type: 'OutPutL', x: 350, y: 200, width: 60, height: 30, label: 'Y4', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l4' },
      { id: 'l5', type: 'OutPutL', x: 350, y: 270, width: 60, height: 30, label: 'Y5', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l5' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Logic Lab - OR Family: Demonstrates OR gates with 2, 3, 4, and 5 inputs. Any HIGH input results in a HIGH output.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_a', endShapeId: 'or2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_a', endShapeId: 'or3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'sw_a', endShapeId: 'or4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'sw_a', endShapeId: 'or5', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'or2', endShapeId: 'l2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'or3', endShapeId: 'l3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'or4', endShapeId: 'l4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'or5', endShapeId: 'l5', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Logic Lab: Universal Gates': {
    fileName: 'Universal Lab',
    shapes: [
      { id: 'nand2', type: 'NAND', x: 150, y: 50, width: 100, height: 50, label: 'NAND-2', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nand2' },
      { id: 'nand3', type: 'NAND3', x: 150, y: 120, width: 100, height: 50, label: 'NAND-3', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 25, label: 'B', value: 0, name: 'b' }, { x: 0, y: 40, label: 'C', value: 0, name: 'c' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nand3' },
      { id: 'nand4', type: 'NAND4', x: 150, y: 190, width: 100, height: 50, label: 'NAND-4', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 18, label: 'B', value: 0, name: 'b' }, { x: 0, y: 32, label: 'C', value: 0, name: 'c' }, { x: 0, y: 45, label: 'D', value: 0, name: 'd' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nand4' },
      { id: 'nor2', type: 'NOR', x: 350, y: 50, width: 100, height: 50, label: 'NOR-2', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nor2' },
      { id: 'nor3', type: 'NOR3', x: 350, y: 120, width: 100, height: 50, label: 'NOR-3', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 25, label: 'B', value: 0, name: 'b' }, { x: 0, y: 40, label: 'C', value: 0, name: 'c' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nor3' },
      { id: 'nor4', type: 'NOR4', x: 350, y: 190, width: 100, height: 50, label: 'NOR-4', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 18, label: 'B', value: 0, name: 'b' }, { x: 0, y: 32, label: 'C', value: 0, name: 'c' }, { x: 0, y: 45, label: 'D', value: 0, name: 'd' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'nor4' },
      { id: 'sw_a', type: 'ToggleSwitch', x: 20, y: 120, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_a' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Logic Lab - Universal Gates: Showcases NAND and NOR gates. These are "universal" because any logic function can be built using only NAND or only NOR gates.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_a', endShapeId: 'nand2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_a', endShapeId: 'nand3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'sw_a', endShapeId: 'nand4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'sw_a', endShapeId: 'nor2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'sw_a', endShapeId: 'nor3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'sw_a', endShapeId: 'nor4', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Logic Lab: Exclusive Gates': {
    fileName: 'Exclusive Lab',
    shapes: [
      { id: 'xor2', type: 'XOR', x: 200, y: 50, width: 100, height: 50, label: 'XOR-2', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'xor2' },
      { id: 'xor3', type: 'XOR3', x: 200, y: 120, width: 100, height: 50, label: 'XOR-3', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 25, label: 'B', value: 0, name: 'b' }, { x: 0, y: 40, label: 'C', value: 0, name: 'c' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'xor3' },
      { id: 'xor4', type: 'XOR4', x: 200, y: 190, width: 100, height: 50, label: 'XOR-4', inputs: [{ x: 0, y: 5, label: 'A', value: 0, name: 'a' }, { x: 0, y: 18, label: 'B', value: 0, name: 'b' }, { x: 0, y: 32, label: 'C', value: 0, name: 'c' }, { x: 0, y: 45, label: 'D', value: 0, name: 'd' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'xor4' },
      { id: 'xnor', type: 'XNOR', x: 200, y: 260, width: 100, height: 50, label: 'XNOR', inputs: [{ x: 0, y: 10, label: 'A', value: 0, name: 'a' }, { x: 0, y: 40, label: 'B', value: 0, name: 'b' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'xnor' },
      { id: 'sw_a', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw_a' },
      { id: 'sw_b', type: 'ToggleSwitch', x: 50, y: 180, width: 80, height: 40, label: 'Input B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_b' },
      { id: 'l1', type: 'OutPutL', x: 350, y: 60, width: 60, height: 30, label: 'XOR2', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l1' },
      { id: 'l2', type: 'OutPutL', x: 350, y: 270, width: 60, height: 30, label: 'XNOR', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l2' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Logic Lab - Exclusive Gates: XOR outputs HIGH when an odd number of inputs are HIGH. XNOR is the inverse of XOR.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_a', endShapeId: 'xor2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_b', endShapeId: 'xor2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'sw_a', endShapeId: 'xnor', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'sw_b', endShapeId: 'xnor', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'xor2', endShapeId: 'l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'xnor', endShapeId: 'l2', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Logic Lab: Inverters & Buffers': {
    fileName: 'Inv Lab',
    shapes: [
      { id: 'not', type: 'NOT', x: 200, y: 100, width: 100, height: 50, label: 'NOT', inputs: [{ x: 0, y: 25, label: 'A', value: 0, name: 'a' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'not' },
      { id: 'buf', type: 'Buffer', x: 200, y: 200, width: 100, height: 50, label: 'Buffer', inputs: [{ x: 0, y: 25, label: 'A', value: 0, name: 'a' }], outputs: [{ x: 100, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'buf' },
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Input', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'l1', type: 'OutPutL', x: 350, y: 110, width: 60, height: 30, label: 'NOT Out', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'l1' },
      { id: 'l2', type: 'OutPutL', x: 350, y: 210, width: 60, height: 30, label: 'BUF Out', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'l2' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 50, label: 'Logic Lab - Inverters & Buffers: NOT inverts the input signal. Buffer passes the signal through (often used for amplification or delay).', inputs: [], outputs: [], name: 'desc', color: '#9ca3af', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'not', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'buf', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'not', endShapeId: 'l1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'buf', endShapeId: 'l2', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7408: Basic AND Logic': {
    fileName: '7408 Basic',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'ic', type: 'IC7408', x: 200, y: 100, width: 160, height: 80, label: '74LS08', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7408 Basic AND Logic: Demonstrates a single AND gate within the 74LS08 IC. Both inputs must be HIGH for the LED to light up.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7408: 3-Input AND Gate': {
    fileName: '7408 3-Input',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 110, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'sw3', type: 'ToggleSwitch', x: 50, y: 170, width: 80, height: 40, label: 'C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw3' },
      { id: 'ic', type: 'IC7408', x: 200, y: 100, width: 160, height: 80, label: '74LS08', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7408 3-Input AND Gate: Cascades two AND gates within the same IC to create a 3-input AND gate. (A AND B) AND C.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 }, // 1Y to 2A
      { id: 'c4', startShapeId: 'sw3', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 }, // C to 2B
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 1, endInputIndex: 0 }, // 2Y to LED
    ]
  },
  '7408: Quad AND Tester': {
    fileName: '7408 Quad Tester',
    shapes: [
      { id: 'ic', type: 'IC7408', x: 200, y: 100, width: 160, height: 80, label: '74LS08', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'high', type: 'HighConstant', x: 50, y: 120, width: 80, height: 40, label: 'Logic 1', inputs: [], outputs: [{ x: 70, y: 20, label: '1', value: 1, name: 'out' }], name: 'high' },
      { id: 'led1', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'Y1', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led1' },
      { id: 'led2', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'Y2', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led2' },
      { id: 'led3', type: 'OutPutL', x: 400, y: 150, width: 60, height: 30, label: 'Y3', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led3' },
      { id: 'led4', type: 'OutPutL', x: 400, y: 200, width: 60, height: 30, label: 'Y4', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led4' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: '7408 Quad AND Tester: Tests all four AND gates in the IC by connecting all inputs to a HIGH constant.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c6', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 5 },
      { id: 'c7', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 6 },
      { id: 'c8', startShapeId: 'high', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 7 },
      { id: 'c9', startShapeId: 'ic', endShapeId: 'led1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'ic', endShapeId: 'led2', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c11', startShapeId: 'ic', endShapeId: 'led3', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c12', startShapeId: 'ic', endShapeId: 'led4', startOutputIndex: 3, endInputIndex: 0 },
    ]
  },
  '7400: Basic NAND Logic': {
    fileName: '7400 Basic',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'ic', type: 'IC7400', x: 200, y: 100, width: 160, height: 80, label: '74LS00', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7400 Basic NAND Logic: Demonstrates a single NAND gate. The output is LOW only when both inputs are HIGH.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7400: NAND as Inverter': {
    fileName: '7400 Inverter',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 125, width: 80, height: 40, label: 'Input', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'ic', type: 'IC7400', x: 200, y: 100, width: 160, height: 80, label: '74LS00', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7400 NAND as Inverter: By tying both inputs of a NAND gate together, it functions as a NOT gate (Inverter).', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7400: SR Latch (NAND)': {
    fileName: '7400 SR Latch',
    shapes: [
      { id: 'sw_s', type: 'PushButton', x: 50, y: 80, width: 80, height: 40, label: 'SET (Active Low)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw_s' },
      { id: 'sw_r', type: 'PushButton', x: 50, y: 180, width: 80, height: 40, label: 'RESET (Active Low)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw_r' },
      { id: 'ic', type: 'IC7400', x: 200, y: 100, width: 160, height: 80, label: '74LS00', inputs: [{ x: 20, y: 80, label: '1A', value: 1, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 1, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led_q', type: 'OutPutL', x: 400, y: 80, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led_q' },
      { id: 'led_qn', type: 'OutPutL', x: 400, y: 180, width: 60, height: 30, label: 'Q!', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_qn' },
      { id: 't1', type: 'Text', x: 50, y: 280, width: 500, height: 50, label: '7400 SR Latch: A basic memory element built using cross-coupled NAND gates. Active-low inputs.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_s', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 }, // S to 1A
      { id: 'c2', startShapeId: 'sw_r', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 }, // R to 2B
      { id: 'c3', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 }, // 1Y to 2A
      { id: 'c4', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 1, endInputIndex: 1 }, // 2Y to 1B
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led_q', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'ic', endShapeId: 'led_qn', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  '7432: Basic OR Logic': {
    fileName: '7432 Basic',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'ic', type: 'IC7432', x: 200, y: 100, width: 160, height: 80, label: '74LS32', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7432 Basic OR Logic: Demonstrates a single OR gate. The output is HIGH if at least one input is HIGH.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7432: 3-Input OR Gate': {
    fileName: '7432 3-Input',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 110, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'sw3', type: 'ToggleSwitch', x: 50, y: 170, width: 80, height: 40, label: 'C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw3' },
      { id: 'ic', type: 'IC7432', x: 200, y: 100, width: 160, height: 80, label: '74LS32', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7432 3-Input OR Gate: Cascades two OR gates within the same IC to create a 3-input OR gate. (A OR B) OR C.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 }, // 1Y to 2A
      { id: 'c4', startShapeId: 'sw3', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 }, // C to 2B
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 1, endInputIndex: 0 }, // 2Y to LED
    ]
  },
  '7432: Quad OR Tester': {
    fileName: '7432 Quad Tester',
    shapes: [
      { id: 'ic', type: 'IC7432', x: 200, y: 100, width: 160, height: 80, label: '74LS32', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Gate 1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Gate 2', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw2' },
      { id: 'sw3', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Gate 3', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw3' },
      { id: 'sw4', type: 'ToggleSwitch', x: 50, y: 200, width: 80, height: 40, label: 'Gate 4', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw4' },
      { id: 'led1', type: 'OutPutL', x: 400, y: 50, width: 60, height: 30, label: 'Y1', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led1' },
      { id: 'led2', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'Y2', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led2' },
      { id: 'led3', type: 'OutPutL', x: 400, y: 150, width: 60, height: 30, label: 'Y3', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led3' },
      { id: 'led4', type: 'OutPutL', x: 400, y: 200, width: 60, height: 30, label: 'Y4', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led4' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: '7432 Quad OR Tester: Tests all four OR gates in the IC. Activating any gate switch will light its corresponding LED.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c3', startShapeId: 'sw3', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c4', startShapeId: 'sw4', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 6 },
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'ic', endShapeId: 'led2', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'ic', endShapeId: 'led3', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'ic', endShapeId: 'led4', startOutputIndex: 3, endInputIndex: 0 },
    ]
  },
  '7402: Basic NOR Logic': {
    fileName: '7402 Basic',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'ic', type: 'IC7402', x: 200, y: 100, width: 160, height: 80, label: '74LS02', inputs: [{ x: 40, y: 80, label: '1A', value: 0, name: '1a' }, { x: 60, y: 80, label: '1B', value: 0, name: '1b' }, { x: 100, y: 80, label: '2A', value: 0, name: '2a' }, { x: 120, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 20, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7402 Basic NOR Logic: Demonstrates a single NOR gate. The output is HIGH only when both inputs are LOW.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7402: NOR SR Latch': {
    fileName: '7402 SR Latch',
    shapes: [
      { id: 'sw_s', type: 'PushButton', x: 50, y: 80, width: 80, height: 40, label: 'SET (Active High)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_s' },
      { id: 'sw_r', type: 'PushButton', x: 50, y: 180, width: 80, height: 40, label: 'RESET (Active High)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_r' },
      { id: 'ic', type: 'IC7402', x: 200, y: 100, width: 160, height: 80, label: '74LS02', inputs: [{ x: 40, y: 80, label: '1A', value: 0, name: '1a' }, { x: 60, y: 80, label: '1B', value: 1, name: '1b' }, { x: 100, y: 80, label: '2A', value: 1, name: '2a' }, { x: 120, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 20, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led_q', type: 'OutPutL', x: 400, y: 80, width: 60, height: 30, label: 'Q', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led_q' },
      { id: 'led_qn', type: 'OutPutL', x: 400, y: 180, width: 60, height: 30, label: 'Q!', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led_qn' },
      { id: 't1', type: 'Text', x: 50, y: 280, width: 500, height: 50, label: '7402 NOR SR Latch: A basic memory element built using cross-coupled NOR gates. Active-high inputs.', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_s', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 }, // S to 2B
      { id: 'c2', startShapeId: 'sw_r', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 }, // R to 1A
      { id: 'c3', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 }, // 1Y to 2A
      { id: 'c4', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 1, endInputIndex: 1 }, // 2Y to 1B
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led_q', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'ic', endShapeId: 'led_qn', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7402: NOR as Inverter': {
    fileName: '7402 Inverter',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 125, width: 80, height: 40, label: 'Input', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'ic', type: 'IC7402', x: 200, y: 100, width: 160, height: 80, label: '74LS02', inputs: [{ x: 40, y: 80, label: '1A', value: 0, name: '1a' }, { x: 60, y: 80, label: '1B', value: 0, name: '1b' }, { x: 100, y: 80, label: '2A', value: 0, name: '2a' }, { x: 120, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 20, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 1, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 1, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7402 NOR as Inverter: By tying both inputs of a NOR gate together, it functions as a NOT gate (Inverter).', inputs: [], outputs: [], name: 'desc', color: '#ef4444', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7486: Basic XOR Logic': {
    fileName: '7486 Basic',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'ic', type: 'IC7486', x: 200, y: 100, width: 160, height: 80, label: '74LS86', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7486 Basic XOR Logic: Demonstrates a single XOR gate. The output is HIGH only when the inputs are different.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7486: Controlled Inverter': {
    fileName: '7486 Inverter',
    shapes: [
      { id: 'sw_data', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Data', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw_data' },
      { id: 'sw_ctrl', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'Invert?', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_ctrl' },
      { id: 'ic', type: 'IC7486', x: 200, y: 100, width: 160, height: 80, label: '74LS86', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Result', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7486 Controlled Inverter: When "Invert?" is HIGH, the output is the inverse of "Data". When LOW, the output matches "Data".', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw_data', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_ctrl', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7486: Parity Bit Generator': {
    fileName: '7486 Parity',
    shapes: [
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 50, width: 80, height: 40, label: 'Bit 0', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 110, width: 80, height: 40, label: 'Bit 1', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw2' },
      { id: 'sw3', type: 'ToggleSwitch', x: 50, y: 170, width: 80, height: 40, label: 'Bit 2', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw3' },
      { id: 'ic', type: 'IC7486', x: 200, y: 100, width: 160, height: 80, label: '74LS86', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 40, y: 80, label: '1B', value: 0, name: '1b' }, { x: 80, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '2B', value: 0, name: '2b' }, { x: 100, y: 0, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '3B', value: 0, name: '3b' }, { x: 40, y: 0, label: '4A', value: 0, name: '4a' }, { x: 60, y: 0, label: '4B', value: 0, name: '4b' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 60, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 120, y: 80, label: '2Y', value: 0, name: '2y' }, { x: 140, y: 0, label: '3Y', value: 0, name: '3y' }, { x: 80, y: 0, label: '4Y', value: 0, name: '4y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Even Parity', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7486 Parity Bit Generator: Uses XOR gates to generate an even parity bit for a 3-bit input. The LED is HIGH if an odd number of inputs are HIGH.', inputs: [], outputs: [], name: 'desc', color: '#8b5cf6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 }, // (B0 XOR B1) to 2A
      { id: 'c4', startShapeId: 'sw3', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 }, // B2 to 2B
      { id: 'c5', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 1, endInputIndex: 0 }, // 2Y to LED
    ]
  },
  '7404: Basic NOT Logic': {
    fileName: '7404 Basic',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 125, width: 80, height: 40, label: 'Input', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'ic', type: 'IC7404', x: 200, y: 100, width: 160, height: 80, label: '74LS04', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 60, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '4A', value: 0, name: '4a' }, { x: 80, y: 0, label: '5A', value: 0, name: '5a' }, { x: 40, y: 0, label: '6A', value: 0, name: '6a' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 40, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 120, y: 80, label: '3Y', value: 1, name: '3y' }, { x: 140, y: 0, label: '4Y', value: 1, name: '4y' }, { x: 100, y: 0, label: '5Y', value: 1, name: '5y' }, { x: 60, y: 0, label: '6Y', value: 1, name: '6y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7404 Basic NOT Logic: Demonstrates a single inverter. The output is always the opposite of the input.', inputs: [], outputs: [], name: 'desc', color: '#9ca3af', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7404: Hex NOT Tester': {
    fileName: '7404 Hex Tester',
    shapes: [
      { id: 'ic', type: 'IC7404', x: 200, y: 100, width: 160, height: 80, label: '74LS04', inputs: [{ x: 20, y: 80, label: '1A', value: 0, name: '1a' }, { x: 60, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '4A', value: 0, name: '4a' }, { x: 80, y: 0, label: '5A', value: 0, name: '5a' }, { x: 40, y: 0, label: '6A', value: 0, name: '6a' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 40, y: 80, label: '1Y', value: 1, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 120, y: 80, label: '3Y', value: 1, name: '3y' }, { x: 140, y: 0, label: '4Y', value: 1, name: '4y' }, { x: 100, y: 0, label: '5Y', value: 1, name: '5y' }, { x: 60, y: 0, label: '6Y', value: 1, name: '6y' }], name: 'ic' },
      { id: 'low', type: 'LowConstant', x: 50, y: 120, width: 80, height: 40, label: 'Logic 0', inputs: [], outputs: [{ x: 70, y: 20, label: '0', value: 0, name: 'out' }], name: 'low' },
      { id: 'led1', type: 'OutPutL', x: 400, y: 20, width: 60, height: 30, label: 'Y1', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led1' },
      { id: 'led2', type: 'OutPutL', x: 400, y: 60, width: 60, height: 30, label: 'Y2', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led2' },
      { id: 'led3', type: 'OutPutL', x: 400, y: 100, width: 60, height: 30, label: 'Y3', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led3' },
      { id: 'led4', type: 'OutPutL', x: 400, y: 140, width: 60, height: 30, label: 'Y4', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led4' },
      { id: 'led5', type: 'OutPutL', x: 400, y: 180, width: 60, height: 30, label: 'Y5', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led5' },
      { id: 'led6', type: 'OutPutL', x: 400, y: 220, width: 60, height: 30, label: 'Y6', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led6' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 500, height: 50, label: '7404 Hex NOT Tester: Tests all six inverters in the IC by connecting all inputs to a LOW constant. All LEDs should be HIGH.', inputs: [], outputs: [], name: 'desc', color: '#9ca3af', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c6', startShapeId: 'low', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 5 },
      { id: 'c7', startShapeId: 'ic', endShapeId: 'led1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'ic', endShapeId: 'led2', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c9', startShapeId: 'ic', endShapeId: 'led3', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'ic', endShapeId: 'led4', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c11', startShapeId: 'ic', endShapeId: 'led5', startOutputIndex: 4, endInputIndex: 0 },
      { id: 'c12', startShapeId: 'ic', endShapeId: 'led6', startOutputIndex: 5, endInputIndex: 0 },
    ]
  },
  '7404: Cascaded NOT (Buffer)': {
    fileName: '7404 Buffer',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 125, width: 80, height: 40, label: 'Input', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'sw' },
      { id: 'ic', type: 'IC7404', x: 200, y: 100, width: 160, height: 80, label: '74LS04', inputs: [{ x: 20, y: 80, label: '1A', value: 1, name: '1a' }, { x: 60, y: 80, label: '2A', value: 0, name: '2a' }, { x: 100, y: 80, label: '3A', value: 0, name: '3a' }, { x: 120, y: 0, label: '4A', value: 0, name: '4a' }, { x: 80, y: 0, label: '5A', value: 0, name: '5a' }, { x: 40, y: 0, label: '6A', value: 0, name: '6a' }, { x: 20, y: 0, label: 'VCC', value: 1, name: 'vcc' }, { x: 140, y: 80, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 40, y: 80, label: '1Y', value: 0, name: '1y' }, { x: 80, y: 80, label: '2Y', value: 1, name: '2y' }, { x: 120, y: 80, label: '3Y', value: 1, name: '3y' }, { x: 140, y: 0, label: '4Y', value: 1, name: '4y' }, { x: 100, y: 0, label: '5Y', value: 1, name: '5y' }, { x: 60, y: 0, label: '6Y', value: 1, name: '6y' }], name: 'ic' },
      { id: 'led', type: 'OutPutL', x: 400, y: 125, width: 60, height: 30, label: 'Output', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'led' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 500, height: 50, label: '7404 Cascaded NOT (Buffer): Cascading two inverters results in a non-inverting buffer. The output matches the input.', inputs: [], outputs: [], name: 'desc', color: '#9ca3af', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 0 }, // In to 1A
      { id: 'c2', startShapeId: 'ic', endShapeId: 'ic', startOutputIndex: 0, endInputIndex: 1 }, // 1Y to 2A
      { id: 'c3', startShapeId: 'ic', endShapeId: 'led', startOutputIndex: 1, endInputIndex: 0 }, // 2Y to LED
    ]
  },


  'Reloj Digital 74Ls93': {
    fileName: 'Reloj Digital 74LS93',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 800, height: 40, label: 'Digital Clock using 74LS93 Counters', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 24px Orbitron' },
      { id: 'timer_555', type: 'IC555', x: 50, y: 650, width: 100, height: 80, label: '1Hz Clock', inputs: [{ x: 0, y: 20, label: 'TRIG', value: 0, name: 'trig' }, { x: 0, y: 40, label: 'THRES', value: 0, name: 'thres' }, { x: 0, y: 60, label: 'RESET', value: 1, name: 'reset' }], outputs: [{ x: 100, y: 40, label: 'OUT', value: 0, name: 'out' }], name: 'timer_555' },

      // SECONDS
      { id: 'u_s_cnt', type: 'IC7493', x: 1000, y: 450, width: 120, height: 120, label: 'U_S', inputs: [{ x: 0, y: 15, label: 'CKA', value: 0 }, { x: 0, y: 35, label: 'CKB', value: 0 }, { x: 0, y: 55, label: 'R01', value: 0 }, { x: 0, y: 75, label: 'R02', value: 0 }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 'u_s_cnt' },
      { id: 'u_s_dec', type: 'IC7447', x: 1000, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u_s_dec' },
      { id: 'u_s_disp', type: 'Display', x: 1000, y: 50, width: 100, height: 180, label: 'Sec Units', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u_s_disp' },
      
      { id: 't_s_cnt', type: 'IC7493', x: 850, y: 450, width: 120, height: 120, label: 'T_S', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 't_s_cnt' },
      { id: 't_s_dec', type: 'IC7447', x: 850, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 't_s_dec' },
      { id: 't_s_disp', type: 'Display', x: 850, y: 50, width: 100, height: 180, label: 'Sec Tens', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 't_s_disp' },

      // MINUTES
      { id: 'u_m_cnt', type: 'IC7493', x: 650, y: 450, width: 120, height: 120, label: 'U_M', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 'u_m_cnt' },
      { id: 'u_m_dec', type: 'IC7447', x: 650, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u_m_dec' },
      { id: 'u_m_disp', type: 'Display', x: 650, y: 50, width: 100, height: 180, label: 'Min Units', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u_m_disp' },
      
      { id: 't_m_cnt', type: 'IC7493', x: 500, y: 450, width: 120, height: 120, label: 'T_M', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 't_m_cnt' },
      { id: 't_m_dec', type: 'IC7447', x: 500, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 't_m_dec' },
      { id: 't_m_disp', type: 'Display', x: 500, y: 50, width: 100, height: 180, label: 'Min Tens', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 't_m_disp' },

      // HOURS
      { id: 'u_h_cnt', type: 'IC7493', x: 300, y: 450, width: 120, height: 120, label: 'U_H', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 'u_h_cnt' },
      { id: 'u_h_dec', type: 'IC7447', x: 300, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u_h_dec' },
      { id: 'u_h_disp', type: 'Display', x: 300, y: 50, width: 100, height: 180, label: 'Hour Units', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u_h_disp' },
      
      { id: 't_h_cnt', type: 'IC7493', x: 150, y: 450, width: 120, height: 120, label: 'T_H', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 't_h_cnt' },
      { id: 't_h_dec', type: 'IC7447', x: 150, y: 250, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 't_h_dec' },
      { id: 't_h_disp', type: 'Display', x: 150, y: 50, width: 100, height: 180, label: 'Hour Tens', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 't_h_disp' },

      { id: 'desc', type: 'Text', x: 50, y: 750, width: 800, height: 100, label: 'Digital Clock using 74LS93 (4-bit binary counter) and 74LS47 (BCD to 7-segment decoder). The 555 timer provides a 1Hz clock signal. Reset logic is implemented by connecting specific outputs to the R0(1) and R0(2) pins of the 74LS93 to create Mod-10, Mod-6, and Mod-24 counters.', inputs: [], outputs: [], name: 'desc', color: '#fbbf24', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c_s_u_clk', startShapeId: 'timer_555', endShapeId: 'u_s_cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_s_u_qa_ckb', startShapeId: 'u_s_cnt', endShapeId: 'u_s_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_s_u_r1', startShapeId: 'u_s_cnt', endShapeId: 'u_s_cnt', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c_s_u_r2', startShapeId: 'u_s_cnt', endShapeId: 'u_s_cnt', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c_s_u_dec_a', startShapeId: 'u_s_cnt', endShapeId: 'u_s_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_s_u_dec_b', startShapeId: 'u_s_cnt', endShapeId: 'u_s_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_s_u_dec_c', startShapeId: 'u_s_cnt', endShapeId: 'u_s_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_s_u_dec_d', startShapeId: 'u_s_cnt', endShapeId: 'u_s_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_s_u_disp_${i}`, startShapeId: 'u_s_dec', endShapeId: 'u_s_disp', startOutputIndex: i, endInputIndex: i })),

      { id: 'c_s_t_clk', startShapeId: 'u_s_cnt', endShapeId: 't_s_cnt', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c_s_t_qa_ckb', startShapeId: 't_s_cnt', endShapeId: 't_s_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_s_t_r1', startShapeId: 't_s_cnt', endShapeId: 't_s_cnt', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c_s_t_r2', startShapeId: 't_s_cnt', endShapeId: 't_s_cnt', startOutputIndex: 2, endInputIndex: 3 },
      { id: 'c_s_t_dec_a', startShapeId: 't_s_cnt', endShapeId: 't_s_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_s_t_dec_b', startShapeId: 't_s_cnt', endShapeId: 't_s_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_s_t_dec_c', startShapeId: 't_s_cnt', endShapeId: 't_s_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_s_t_dec_d', startShapeId: 't_s_cnt', endShapeId: 't_s_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_s_t_disp_${i}`, startShapeId: 't_s_dec', endShapeId: 't_s_disp', startOutputIndex: i, endInputIndex: i })),

      { id: 'c_m_u_clk', startShapeId: 't_s_cnt', endShapeId: 'u_m_cnt', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c_m_u_qa_ckb', startShapeId: 'u_m_cnt', endShapeId: 'u_m_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_m_u_r1', startShapeId: 'u_m_cnt', endShapeId: 'u_m_cnt', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c_m_u_r2', startShapeId: 'u_m_cnt', endShapeId: 'u_m_cnt', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c_m_u_dec_a', startShapeId: 'u_m_cnt', endShapeId: 'u_m_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_m_u_dec_b', startShapeId: 'u_m_cnt', endShapeId: 'u_m_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_m_u_dec_c', startShapeId: 'u_m_cnt', endShapeId: 'u_m_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_m_u_dec_d', startShapeId: 'u_m_cnt', endShapeId: 'u_m_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_m_u_disp_${i}`, startShapeId: 'u_m_dec', endShapeId: 'u_m_disp', startOutputIndex: i, endInputIndex: i })),

      { id: 'c_m_t_clk', startShapeId: 'u_m_cnt', endShapeId: 't_m_cnt', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c_m_t_qa_ckb', startShapeId: 't_m_cnt', endShapeId: 't_m_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_m_t_r1', startShapeId: 't_m_cnt', endShapeId: 't_m_cnt', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c_m_t_r2', startShapeId: 't_m_cnt', endShapeId: 't_m_cnt', startOutputIndex: 2, endInputIndex: 3 },
      { id: 'c_m_t_dec_a', startShapeId: 't_m_cnt', endShapeId: 't_m_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_m_t_dec_b', startShapeId: 't_m_cnt', endShapeId: 't_m_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_m_t_dec_c', startShapeId: 't_m_cnt', endShapeId: 't_m_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_m_t_dec_d', startShapeId: 't_m_cnt', endShapeId: 't_m_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_m_t_disp_${i}`, startShapeId: 't_m_dec', endShapeId: 't_m_disp', startOutputIndex: i, endInputIndex: i })),

      { id: 'c_h_u_clk', startShapeId: 't_m_cnt', endShapeId: 'u_h_cnt', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c_h_u_qa_ckb', startShapeId: 'u_h_cnt', endShapeId: 'u_h_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_h_u_dec_a', startShapeId: 'u_h_cnt', endShapeId: 'u_h_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_h_u_dec_b', startShapeId: 'u_h_cnt', endShapeId: 'u_h_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_h_u_dec_c', startShapeId: 'u_h_cnt', endShapeId: 'u_h_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_h_u_dec_d', startShapeId: 'u_h_cnt', endShapeId: 'u_h_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_h_u_disp_${i}`, startShapeId: 'u_h_dec', endShapeId: 'u_h_disp', startOutputIndex: i, endInputIndex: i })),

      { id: 'c_h_t_clk', startShapeId: 'u_h_cnt', endShapeId: 't_h_cnt', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c_h_t_qa_ckb', startShapeId: 't_h_cnt', endShapeId: 't_h_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_h_t_dec_a', startShapeId: 't_h_cnt', endShapeId: 't_h_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_h_t_dec_b', startShapeId: 't_h_cnt', endShapeId: 't_h_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_h_t_dec_c', startShapeId: 't_h_cnt', endShapeId: 't_h_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_h_t_dec_d', startShapeId: 't_h_cnt', endShapeId: 't_h_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_h_t_disp_${i}`, startShapeId: 't_h_dec', endShapeId: 't_h_disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  'Digital Clock': {
    fileName: 'Digital Clock',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 800, height: 40, label: 'Digital Clock: 24-Hour System (7490 & 7447)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 24px Orbitron' },
      { id: 'desc', type: 'Text', x: 50, y: 50, width: 1000, height: 40, label: 'Reloj Digital de 24 horas usando contadores 7490 y decodificadores 7447. Incluye botones para ajuste de horas y minutos.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      
      // Displays (U1-U6)
      { id: 'u1', type: 'Display', x: 100, y: 50, width: 100, height: 180, label: 'U1', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u1' },
      { id: 'u2', type: 'Display', x: 250, y: 50, width: 100, height: 180, label: 'U2', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u2' },
      { id: 'u3', type: 'Display', x: 450, y: 50, width: 100, height: 180, label: 'U3', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u3' },
      { id: 'u4', type: 'Display', x: 600, y: 50, width: 100, height: 180, label: 'U4', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u4' },
      { id: 'u5', type: 'Display', x: 800, y: 50, width: 100, height: 180, label: 'U5', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u5' },
      { id: 'u6', type: 'Display', x: 950, y: 50, width: 100, height: 180, label: 'U6', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u6' },

      // Decoders (U7-U12)
      { id: 'u7', type: 'IC7447', x: 100, y: 250, width: 120, height: 180, label: 'U7 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u7' },
      { id: 'u8', type: 'IC7447', x: 250, y: 250, width: 120, height: 180, label: 'U8 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u8' },
      { id: 'u9', type: 'IC7447', x: 450, y: 250, width: 120, height: 180, label: 'U9 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u9' },
      { id: 'u10', type: 'IC7447', x: 600, y: 250, width: 120, height: 180, label: 'U10 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u10' },
      { id: 'u11', type: 'IC7447', x: 800, y: 250, width: 120, height: 180, label: 'U11 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u11' },
      { id: 'u12', type: 'IC7447', x: 950, y: 250, width: 120, height: 180, label: 'U12 (7447)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u12' },

      // Counters (U13-U18)
      { id: 'u13', type: 'IC7490', x: 100, y: 450, width: 120, height: 180, label: 'U13 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u13' },
      { id: 'u14', type: 'IC7490', x: 250, y: 450, width: 120, height: 180, label: 'U14 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u14' },
      { id: 'u15', type: 'IC7490', x: 450, y: 450, width: 120, height: 180, label: 'U15 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u15' },
      { id: 'u16', type: 'IC7490', x: 600, y: 450, width: 120, height: 180, label: 'U16 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u16' },
      { id: 'u17', type: 'IC7490', x: 800, y: 450, width: 120, height: 180, label: 'U17 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u17' },
      { id: 'u18', type: 'IC7490', x: 950, y: 450, width: 120, height: 180, label: 'U18 (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u18' },

      // Control Logic
      { id: 'u19', type: 'OR', x: 550, y: 650, width: 60, height: 60, label: 'U19 (OR)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 45, label: 'B' }], outputs: [{ x: 60, y: 30, label: 'Y' }], name: 'u19' },
      { id: 'u20', type: 'OR', x: 200, y: 650, width: 60, height: 60, label: 'U20 (OR)', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 45, label: 'B' }], outputs: [{ x: 60, y: 30, label: 'Y' }], name: 'u20' },
      { id: 'x1', type: 'PushButton', x: 550, y: 750, width: 60, height: 40, label: 'Set Min', inputs: [], outputs: [{ x: 60, y: 20, label: 'Out' }], name: 'x1' },
      { id: 'x2', type: 'PushButton', x: 200, y: 750, width: 60, height: 40, label: 'Set Hour', inputs: [], outputs: [{ x: 60, y: 20, label: 'Out' }], name: 'x2' },
      { id: 'xfg1', type: 'Clock', x: 1100, y: 450, width: 100, height: 60, label: 'XFG1 (1Hz)', inputs: [], outputs: [{ x: 100, y: 30, label: 'CLK' }], name: 'xfg1', frequency: 1 },
      { id: 'gnd', type: 'LowConstant', x: 1100, y: 600, width: 40, height: 40, label: 'GND', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      // Seconds Units (U18)
      { id: 'c1', startShapeId: 'xfg1', endShapeId: 'u18', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'u18', endShapeId: 'u18', startOutputIndex: 0, endInputIndex: 1 }, // Q0 to CP1
      { id: 'c3', startShapeId: 'u18', endShapeId: 'u12', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'u18', endShapeId: 'u12', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'u18', endShapeId: 'u12', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'u18', endShapeId: 'u12', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u12_u6_${i}`, startShapeId: 'u12', endShapeId: 'u6', startOutputIndex: i, endInputIndex: i })),

      // Seconds Tens (U17)
      { id: 'c7', startShapeId: 'u18', endShapeId: 'u17', startOutputIndex: 3, endInputIndex: 0 }, // U18 Q3 to U17 CP0
      { id: 'c8', startShapeId: 'u17', endShapeId: 'u17', startOutputIndex: 0, endInputIndex: 1 }, // Q0 to CP1
      { id: 'c9', startShapeId: 'u17', endShapeId: 'u17', startOutputIndex: 1, endInputIndex: 2 }, // Q1 to MR1 (Reset at 6)
      { id: 'c10', startShapeId: 'u17', endShapeId: 'u17', startOutputIndex: 2, endInputIndex: 3 }, // Q2 to MR2 (Reset at 6)
      { id: 'c11', startShapeId: 'u17', endShapeId: 'u11', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c12', startShapeId: 'u17', endShapeId: 'u11', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c13', startShapeId: 'u17', endShapeId: 'u11', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c14', startShapeId: 'u17', endShapeId: 'u11', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u11_u5_${i}`, startShapeId: 'u11', endShapeId: 'u5', startOutputIndex: i, endInputIndex: i })),

      // Minutes Units (U16)
      { id: 'c15', startShapeId: 'u17', endShapeId: 'u19', startOutputIndex: 2, endInputIndex: 0 }, // U17 Q2 to OR
      { id: 'c16', startShapeId: 'x1', endShapeId: 'u19', startOutputIndex: 0, endInputIndex: 1 }, // Button to OR
      { id: 'c17', startShapeId: 'u19', endShapeId: 'u16', startOutputIndex: 0, endInputIndex: 0 }, // OR to U16 CP0
      { id: 'c18', startShapeId: 'u16', endShapeId: 'u16', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c19', startShapeId: 'u16', endShapeId: 'u10', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c20', startShapeId: 'u16', endShapeId: 'u10', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c21', startShapeId: 'u16', endShapeId: 'u10', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c22', startShapeId: 'u16', endShapeId: 'u10', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u10_u4_${i}`, startShapeId: 'u10', endShapeId: 'u4', startOutputIndex: i, endInputIndex: i })),

      // Minutes Tens (U15)
      { id: 'c23', startShapeId: 'u16', endShapeId: 'u15', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c24', startShapeId: 'u15', endShapeId: 'u15', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c25', startShapeId: 'u15', endShapeId: 'u15', startOutputIndex: 1, endInputIndex: 2 }, // Reset at 6
      { id: 'c26', startShapeId: 'u15', endShapeId: 'u15', startOutputIndex: 2, endInputIndex: 3 }, // Reset at 6
      { id: 'c27', startShapeId: 'u15', endShapeId: 'u9', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c28', startShapeId: 'u15', endShapeId: 'u9', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c29', startShapeId: 'u15', endShapeId: 'u9', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c30', startShapeId: 'u15', endShapeId: 'u9', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u9_u3_${i}`, startShapeId: 'u9', endShapeId: 'u3', startOutputIndex: i, endInputIndex: i })),

      // Hours Units (U14)
      { id: 'c31', startShapeId: 'u15', endShapeId: 'u20', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c32', startShapeId: 'x2', endShapeId: 'u20', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c33', startShapeId: 'u20', endShapeId: 'u14', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c34', startShapeId: 'u14', endShapeId: 'u14', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c35', startShapeId: 'u14', endShapeId: 'u8', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c36', startShapeId: 'u14', endShapeId: 'u8', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c37', startShapeId: 'u14', endShapeId: 'u8', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c38', startShapeId: 'u14', endShapeId: 'u8', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u8_u2_${i}`, startShapeId: 'u8', endShapeId: 'u2', startOutputIndex: i, endInputIndex: i })),

      // Hours Tens (U13)
      { id: 'c39', startShapeId: 'u14', endShapeId: 'u13', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c40', startShapeId: 'u13', endShapeId: 'u13', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c41', startShapeId: 'u13', endShapeId: 'u7', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c42', startShapeId: 'u13', endShapeId: 'u7', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c43', startShapeId: 'u13', endShapeId: 'u7', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c44', startShapeId: 'u13', endShapeId: 'u7', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_u7_u1_${i}`, startShapeId: 'u7', endShapeId: 'u1', startOutputIndex: i, endInputIndex: i })),

      // 24-Hour Reset Logic (U13 Q1 and U14 Q2)
      { id: 'c45', startShapeId: 'u13', endShapeId: 'u13', startOutputIndex: 1, endInputIndex: 2 }, // U13 Q1 to U13 MR1
      { id: 'c46', startShapeId: 'u14', endShapeId: 'u13', startOutputIndex: 2, endInputIndex: 3 }, // U14 Q2 to U13 MR2
      { id: 'c47', startShapeId: 'u13', endShapeId: 'u14', startOutputIndex: 1, endInputIndex: 2 }, // U13 Q1 to U14 MR1
      { id: 'c48', startShapeId: 'u14', endShapeId: 'u14', startOutputIndex: 2, endInputIndex: 3 }, // U14 Q2 to U14 MR2
    ]
  },
  '74LS47: BCD to 7-Segment Decoder': {
    fileName: '74LS47 BCD Decoder',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74LS47: BCD to 7-Segment Decoder', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Decodifica una entrada BCD (0-9) para mostrarla en un display de 7 segmentos.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'sw3', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'D (MSB)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0 }], name: 'sw3' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 140, width: 80, height: 40, label: 'C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0 }], name: 'sw2' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 200, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0 }], name: 'sw1' },
      { id: 'sw0', type: 'ToggleSwitch', x: 50, y: 260, width: 80, height: 40, label: 'A (LSB)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0 }], name: 'sw0' },
      { id: 'dec', type: 'IC7447', x: 200, y: 100, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec' },
      { id: 'disp', type: 'Display', x: 400, y: 80, width: 100, height: 200, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp' },
      { id: 'label', type: 'Text', x: 50, y: 350, width: 500, height: 60, label: 'Decodificador BCD a 7 segmentos 74LS47. Convierte una entrada binaria de 4 bits en el código necesario para encender un display de ánodo común.', inputs: [], outputs: [], name: 'label', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c0', startShapeId: 'sw0', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c3', startShapeId: 'sw3', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `cd${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  '74LS93 & 74LS47: Decade Counter (0-9)': {
    fileName: 'Decade Counter 0-9',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74LS93 & 74LS47: Decade Counter (0-9)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Contador de décadas que utiliza el 74LS93 para contar pulsos y el 74LS47 para visualizar el resultado.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 1 },
      { id: 'cnt', type: 'IC7493', x: 200, y: 100, width: 120, height: 120, label: '74LS93', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 'cnt' },
      { id: 'dec', type: 'IC7447', x: 400, y: 100, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec' },
      { id: 'disp', type: 'Display', x: 600, y: 80, width: 100, height: 200, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 1, endInputIndex: 2 }, // QB to R01
      { id: 'c4', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 3, endInputIndex: 3 }, // QD to R02
      { id: 'c5', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c7', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c8', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `cd${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  'BCD to 7-Segment Decoder (Schematic)': {
    fileName: 'BCD to 7-Seg Schematic',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 800, height: 40, label: 'BCD to 7-Segment Display Decoder', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 24px Inter' },
      
      // Inputs
      { id: 'in_w', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'W (MSB)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'in_w', color: '#9333ea' },
      { id: 'in_x', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'X', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'in_x', color: '#9333ea' },
      { id: 'in_y', type: 'ToggleSwitch', x: 50, y: 240, width: 80, height: 40, label: 'Y', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'in_y', color: '#9333ea' },
      { id: 'in_z', type: 'ToggleSwitch', x: 50, y: 320, width: 80, height: 40, label: 'Z (LSB)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'in_z', color: '#9333ea' },

      // Inverters
      { id: 'not_x', type: 'NOT', x: 220, y: 180, width: 60, height: 40, label: 'NOT X', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 60, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not_x' },
      { id: 'not_y', type: 'NOT', x: 220, y: 280, width: 60, height: 40, label: 'NOT Y', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 60, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not_y' },
      { id: 'not_z', type: 'NOT', x: 220, y: 380, width: 60, height: 40, label: 'NOT Z', inputs: [{ x: 0, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [{ x: 60, y: 20, label: 'Out', value: 1, name: 'out' }], name: 'not_z' },

      // AND Gates (Logic terms)
      { id: 'and1', type: 'AND', x: 450, y: 100, width: 60, height: 40, label: '1', inputs: [{ x: 0, y: 10, label: 'X', value: 0, name: 'a' }, { x: 0, y: 30, label: 'Z', value: 0, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and1' },
      { id: 'and2', type: 'AND', x: 450, y: 170, width: 60, height: 40, label: '2', inputs: [{ x: 0, y: 10, label: '!X', value: 1, name: 'a' }, { x: 0, y: 30, label: '!Z', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'and2' },
      { id: 'and3', type: 'AND', x: 450, y: 240, width: 60, height: 40, label: '3', inputs: [{ x: 0, y: 10, label: '!Y', value: 1, name: 'a' }, { x: 0, y: 30, label: '!Z', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'and3' },
      { id: 'and4', type: 'AND', x: 450, y: 310, width: 60, height: 40, label: '4', inputs: [{ x: 0, y: 10, label: '!X', value: 1, name: 'a' }, { x: 0, y: 30, label: 'Y', value: 0, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and4' },
      { id: 'and5', type: 'AND', x: 450, y: 380, width: 60, height: 40, label: '5', inputs: [{ x: 0, y: 10, label: 'Y', value: 0, name: 'a' }, { x: 0, y: 30, label: '!Z', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and5' },
      { id: 'and6', type: 'AND', x: 450, y: 450, width: 60, height: 40, label: '6', inputs: [{ x: 0, y: 10, label: '!X', value: 1, name: 'a' }, { x: 0, y: 30, label: '!Z', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'and6' },
      { id: 'and7', type: 'AND3', x: 450, y: 520, width: 60, height: 50, label: '7', inputs: [{ x: 0, y: 10, label: 'X', value: 0, name: 'a' }, { x: 0, y: 25, label: '!Y', value: 1, name: 'b' }, { x: 0, y: 40, label: 'Z', value: 0, name: 'c' }], outputs: [{ x: 60, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'and7' },
      { id: 'and8', type: 'AND', x: 450, y: 600, width: 60, height: 40, label: '8', inputs: [{ x: 0, y: 10, label: 'X', value: 0, name: 'a' }, { x: 0, y: 30, label: '!Y', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and8' },
      { id: 'and9', type: 'AND', x: 450, y: 670, width: 60, height: 40, label: '9', inputs: [{ x: 0, y: 10, label: 'X', value: 0, name: 'a' }, { x: 0, y: 30, label: '!Z', value: 1, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and9' },
      { id: 'and_yz', type: 'AND', x: 450, y: 740, width: 60, height: 40, label: 'YZ', inputs: [{ x: 0, y: 10, label: 'Y', value: 0, name: 'a' }, { x: 0, y: 30, label: 'Z', value: 0, name: 'b' }], outputs: [{ x: 60, y: 20, label: 'Y', value: 0, name: 'y' }], name: 'and_yz' },

      // OR Gates (Segments)
      { id: 'or_a', type: 'OR4', x: 750, y: 100, width: 80, height: 60, label: 'a', inputs: [{ x: 0, y: 10, label: 'W', value: 0 }, { x: 0, y: 25, label: 'Y', value: 0 }, { x: 0, y: 40, label: '1', value: 0 }, { x: 0, y: 55, label: '2', value: 1 }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'y' }], name: 'or_a' },
      { id: 'or_b', type: 'OR3', x: 750, y: 200, width: 80, height: 50, label: 'b', inputs: [{ x: 0, y: 10, label: '!X', value: 1 }, { x: 0, y: 25, label: '3', value: 1 }, { x: 0, y: 40, label: 'YZ', value: 0 }], outputs: [{ x: 80, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'or_b' },
      { id: 'or_c', type: 'OR3', x: 750, y: 300, width: 80, height: 50, label: 'c', inputs: [{ x: 0, y: 10, label: 'X', value: 0 }, { x: 0, y: 25, label: '!Y', value: 1 }, { x: 0, y: 40, label: 'Z', value: 0 }], outputs: [{ x: 80, y: 25, label: 'Y', value: 1, name: 'y' }], name: 'or_c' },
      { id: 'or_d', type: 'OR5', x: 750, y: 400, width: 80, height: 75, label: 'd', inputs: [{ x: 0, y: 10, label: 'W', value: 0 }, { x: 0, y: 25, label: '6', value: 1 }, { x: 0, y: 40, label: '4', value: 0 }, { x: 0, y: 55, label: '5', value: 0 }, { x: 0, y: 70, label: '7', value: 0 }], outputs: [{ x: 80, y: 37, label: 'Y', value: 1, name: 'y' }], name: 'or_d' },
      { id: 'or_e', type: 'OR', x: 750, y: 520, width: 80, height: 40, label: 'e', inputs: [{ x: 0, y: 10, label: '6', value: 1 }, { x: 0, y: 30, label: '5', value: 0 }], outputs: [{ x: 80, y: 20, label: 'Y', value: 1, name: 'y' }], name: 'or_e' },
      { id: 'or_f', type: 'OR4', x: 750, y: 620, width: 80, height: 60, label: 'f', inputs: [{ x: 0, y: 10, label: 'W', value: 0 }, { x: 0, y: 25, label: '8', value: 0 }, { x: 0, y: 40, label: '9', value: 0 }, { x: 0, y: 55, label: '6', value: 1 }], outputs: [{ x: 80, y: 30, label: 'Y', value: 1, name: 'y' }], name: 'or_f' },
      { id: 'or_g', type: 'OR3', x: 750, y: 740, width: 80, height: 50, label: 'g', inputs: [{ x: 0, y: 10, label: 'W', value: 0 }, { x: 0, y: 25, label: '8', value: 0 }, { x: 0, y: 40, label: '4', value: 0 }], outputs: [{ x: 80, y: 25, label: 'Y', value: 0, name: 'y' }], name: 'or_g' },

      // Outputs
      { id: 'out_a', type: 'OutPutL', x: 950, y: 115, width: 60, height: 30, label: 'a', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_a', color: '#3b82f6' },
      { id: 'out_b', type: 'OutPutL', x: 950, y: 210, width: 60, height: 30, label: 'b', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_b', color: '#3b82f6' },
      { id: 'out_c', type: 'OutPutL', x: 950, y: 310, width: 60, height: 30, label: 'c', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_c', color: '#3b82f6' },
      { id: 'out_d', type: 'OutPutL', x: 950, y: 422, width: 60, height: 30, label: 'd', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_d', color: '#3b82f6' },
      { id: 'out_e', type: 'OutPutL', x: 950, y: 525, width: 60, height: 30, label: 'e', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_e', color: '#3b82f6' },
      { id: 'out_f', type: 'OutPutL', x: 950, y: 635, width: 60, height: 30, label: 'f', inputs: [{ x: 30, y: 15, label: 'In', value: 1, name: 'in' }], outputs: [], name: 'out_f', color: '#3b82f6' },
      { id: 'out_g', type: 'OutPutL', x: 950, y: 750, width: 60, height: 30, label: 'g', inputs: [{ x: 30, y: 15, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'out_g', color: '#3b82f6' },

      // Display
      { id: 'disp', type: 'Display', x: 1100, y: 250, width: 100, height: 300, label: '7-Seg Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
    ] as Shape[],
    connectors: [
      // Input to NOTs
      { id: 'c_nx', startShapeId: 'in_x', endShapeId: 'not_x', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ny', startShapeId: 'in_y', endShapeId: 'not_y', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_nz', startShapeId: 'in_z', endShapeId: 'not_z', startOutputIndex: 0, endInputIndex: 0 },

      // AND Gate Connections
      { id: 'c_a1_x', startShapeId: 'in_x', endShapeId: 'and1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a1_z', startShapeId: 'in_z', endShapeId: 'and1', startOutputIndex: 0, endInputIndex: 1 },
      
      { id: 'c_a2_nx', startShapeId: 'not_x', endShapeId: 'and2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a2_nz', startShapeId: 'not_z', endShapeId: 'and2', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a3_ny', startShapeId: 'not_y', endShapeId: 'and3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a3_nz', startShapeId: 'not_z', endShapeId: 'and3', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a4_nx', startShapeId: 'not_x', endShapeId: 'and4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a4_y', startShapeId: 'in_y', endShapeId: 'and4', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a5_y', startShapeId: 'in_y', endShapeId: 'and5', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a5_nz', startShapeId: 'not_z', endShapeId: 'and5', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a6_nx', startShapeId: 'not_x', endShapeId: 'and6', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a6_nz', startShapeId: 'not_z', endShapeId: 'and6', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a7_x', startShapeId: 'in_x', endShapeId: 'and7', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a7_ny', startShapeId: 'not_y', endShapeId: 'and7', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_a7_z', startShapeId: 'in_z', endShapeId: 'and7', startOutputIndex: 0, endInputIndex: 2 },

      { id: 'c_a8_x', startShapeId: 'in_x', endShapeId: 'and8', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a8_ny', startShapeId: 'not_y', endShapeId: 'and8', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_a9_x', startShapeId: 'in_x', endShapeId: 'and9', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_a9_nz', startShapeId: 'not_z', endShapeId: 'and9', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_ayz_y', startShapeId: 'in_y', endShapeId: 'and_yz', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ayz_z', startShapeId: 'in_z', endShapeId: 'and_yz', startOutputIndex: 0, endInputIndex: 1 },

      // OR Gate Connections
      { id: 'c_ora_w', startShapeId: 'in_w', endShapeId: 'or_a', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ora_y', startShapeId: 'in_y', endShapeId: 'or_a', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_ora_1', startShapeId: 'and1', endShapeId: 'or_a', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_ora_2', startShapeId: 'and2', endShapeId: 'or_a', startOutputIndex: 0, endInputIndex: 3 },

      { id: 'c_orb_nx', startShapeId: 'not_x', endShapeId: 'or_b', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_orb_3', startShapeId: 'and3', endShapeId: 'or_b', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_orb_yz', startShapeId: 'and_yz', endShapeId: 'or_b', startOutputIndex: 0, endInputIndex: 2 },

      { id: 'c_orc_x', startShapeId: 'in_x', endShapeId: 'or_c', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_orc_ny', startShapeId: 'not_y', endShapeId: 'or_c', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_orc_z', startShapeId: 'in_z', endShapeId: 'or_c', startOutputIndex: 0, endInputIndex: 2 },

      { id: 'c_ord_w', startShapeId: 'in_w', endShapeId: 'or_d', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ord_6', startShapeId: 'and6', endShapeId: 'or_d', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_ord_4', startShapeId: 'and4', endShapeId: 'or_d', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_ord_5', startShapeId: 'and5', endShapeId: 'or_d', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_ord_7', startShapeId: 'and7', endShapeId: 'or_d', startOutputIndex: 0, endInputIndex: 4 },

      { id: 'c_ore_6', startShapeId: 'and6', endShapeId: 'or_e', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ore_5', startShapeId: 'and5', endShapeId: 'or_e', startOutputIndex: 0, endInputIndex: 1 },

      { id: 'c_orf_w', startShapeId: 'in_w', endShapeId: 'or_f', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_orf_8', startShapeId: 'and8', endShapeId: 'or_f', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_orf_9', startShapeId: 'and9', endShapeId: 'or_f', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_orf_6', startShapeId: 'and6', endShapeId: 'or_f', startOutputIndex: 0, endInputIndex: 3 },

      { id: 'c_org_w', startShapeId: 'in_w', endShapeId: 'or_g', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_org_8', startShapeId: 'and8', endShapeId: 'or_g', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_org_4', startShapeId: 'and4', endShapeId: 'or_g', startOutputIndex: 0, endInputIndex: 2 },

      // OR to Output LEDs
      { id: 'c_oa', startShapeId: 'or_a', endShapeId: 'out_a', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_ob', startShapeId: 'or_b', endShapeId: 'out_b', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_oc', startShapeId: 'or_c', endShapeId: 'out_c', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_od', startShapeId: 'or_d', endShapeId: 'out_d', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_oe', startShapeId: 'or_e', endShapeId: 'out_e', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_of', startShapeId: 'or_f', endShapeId: 'out_f', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_og', startShapeId: 'or_g', endShapeId: 'out_g', startOutputIndex: 0, endInputIndex: 0 },

      // Output to Display
      { id: 'cd1', startShapeId: 'out_a', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd2', startShapeId: 'out_b', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'cd3', startShapeId: 'out_c', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'cd4', startShapeId: 'out_d', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'cd5', startShapeId: 'out_e', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'cd6', startShapeId: 'out_f', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 5 },
      { id: 'cd7', startShapeId: 'out_g', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 6 },
    ]
  },
  'Countdown (9-0)': {
    fileName: 'Countdown 9-0',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: 'Countdown (9-0) using 74LS192', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Contador regresivo que inicia en 9 y desciende hasta 0 usando el chip 74LS192.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 1 },
      { id: 'high', type: 'HighConstant', x: 50, y: 180, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 240, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'cnt', type: 'IC74192', x: 200, y: 100, width: 120, height: 180, label: '74LS192', inputs: [{ x: 0, y: 15, label: 'UP' }, { x: 0, y: 35, label: 'DN' }, { x: 0, y: 55, label: 'PL' }, { x: 0, y: 75, label: 'MR' }, { x: 0, y: 95, label: 'D0' }, { x: 0, y: 115, label: 'D1' }, { x: 0, y: 135, label: 'D2' }, { x: 0, y: 155, label: 'D3' }], outputs: [{ x: 120, y: 25, label: 'Q0' }, { x: 120, y: 50, label: 'Q1' }, { x: 120, y: 75, label: 'Q2' }, { x: 120, y: 100, label: 'Q3' }, { x: 120, y: 130, label: 'TCU' }, { x: 120, y: 155, label: 'TCD' }], name: 'cnt' },
      { id: 'dec', type: 'IC7447', x: 400, y: 100, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec' },
      { id: 'disp', type: 'Display', x: 600, y: 100, width: 100, height: 180, label: 'Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk_dn', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_high_up', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_high_pl', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_mr', startShapeId: 'low', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_q0_a', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q1_b', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_q2_c', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_q3_d', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_dec_disp_${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  'Binary Counter (0-15)': {
    fileName: 'Binary Counter 0-15',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: 'Binary Counter (0-15) using 74LS93', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Contador binario de 4 bits que muestra valores del 0 al 15 en formato binario y BCD.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 1 },
      { id: 'low', type: 'LowConstant', x: 50, y: 180, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'cnt', type: 'IC7493', x: 200, y: 100, width: 120, height: 120, label: '74LS93', inputs: [{ x: 0, y: 15, label: 'CKA' }, { x: 0, y: 35, label: 'CKB' }, { x: 0, y: 55, label: 'R01' }, { x: 0, y: 75, label: 'R02' }], outputs: [{ x: 120, y: 25, label: 'QA' }, { x: 120, y: 45, label: 'QB' }, { x: 120, y: 65, label: 'QC' }, { x: 120, y: 85, label: 'QD' }], name: 'cnt' },
      { id: 'disp', type: 'DisplayBCD', x: 400, y: 100, width: 100, height: 180, label: 'Display', inputs: [{ x: 0, y: 20, label: 'A' }, { x: 0, y: 60, label: 'B' }, { x: 0, y: 100, label: 'C' }, { x: 0, y: 140, label: 'D' }], outputs: [], name: 'disp' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk_cka', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_qa_ckb', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_low_r1', startShapeId: 'low', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_r2', startShapeId: 'low', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_qa_da', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_qb_db', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_qc_dc', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_qd_dd', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'Decade Counter (0-99)': {
    fileName: 'Decade Counter 0-99',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: 'Decade Counter (0-99) using 74LS90', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Contador de dos dígitos (0-99) utilizando dos etapas de contadores de décadas 74LS90.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 2 },
      { id: 'low', type: 'LowConstant', x: 50, y: 180, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      
      // Units
      { id: 'u_cnt', type: 'IC7490', x: 200, y: 100, width: 120, height: 180, label: 'Units (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 'u_cnt' },
      { id: 'u_dec', type: 'IC7447', x: 200, y: 300, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u_dec' },
      { id: 'u_disp', type: 'Display', x: 200, y: 500, width: 100, height: 180, label: 'Units Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u_disp' },

      // Tens
      { id: 't_cnt', type: 'IC7490', x: 400, y: 100, width: 120, height: 180, label: 'Tens (7490)', inputs: [{ x: 0, y: 15, label: 'CP0' }, { x: 0, y: 40, label: 'CP1' }, { x: 0, y: 65, label: 'MR1' }, { x: 0, y: 90, label: 'MR2' }, { x: 0, y: 115, label: 'MS1' }, { x: 0, y: 140, label: 'MS2' }], outputs: [{ x: 120, y: 15, label: 'Q0' }, { x: 120, y: 40, label: 'Q1' }, { x: 120, y: 65, label: 'Q2' }, { x: 120, y: 90, label: 'Q3' }], name: 't_cnt' },
      { id: 't_dec', type: 'IC7447', x: 400, y: 300, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 't_dec' },
      { id: 't_disp', type: 'Display', x: 400, y: 500, width: 100, height: 180, label: 'Tens Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 't_disp' },
    ] as Shape[],
    connectors: [
      // Units Logic
      { id: 'c_clk_ucp0', startShapeId: 'clk', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_uq0_ucp1', startShapeId: 'u_cnt', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_low_umr1', startShapeId: 'low', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_umr2', startShapeId: 'low', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_low_ums1', startShapeId: 'low', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c_low_ums2', startShapeId: 'low', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 5 },
      { id: 'c_uq0_ua', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_uq1_ub', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_uq2_uc', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_uq3_ud', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_udec_udisp_${i}`, startShapeId: 'u_dec', endShapeId: 'u_disp', startOutputIndex: i, endInputIndex: i })),

      // Tens Logic
      { id: 'c_uq3_tcp0', startShapeId: 'u_cnt', endShapeId: 't_cnt', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c_tq0_tcp1', startShapeId: 't_cnt', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_low_tmr1', startShapeId: 'low', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_tmr2', startShapeId: 'low', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_low_tms1', startShapeId: 'low', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c_low_tms2', startShapeId: 'low', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 5 },
      { id: 'c_tq0_ta', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_tq1_tb', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_tq2_tc', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_tq3_td', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_tdec_tdisp_${i}`, startShapeId: 't_dec', endShapeId: 't_disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  'Decade Counter (0-99) Alt': {
    fileName: 'Decade Counter 0-99 Alt',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: 'Decade Counter (0-99) using 74LS192', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Versión alternativa del contador 0-99 utilizando chips 74LS192 con capacidad de carga.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 2 },
      { id: 'high', type: 'HighConstant', x: 50, y: 180, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 240, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      
      // Units
      { id: 'u_cnt', type: 'IC74192', x: 200, y: 100, width: 120, height: 180, label: 'Units (74192)', inputs: [{ x: 0, y: 15, label: 'UP' }, { x: 0, y: 35, label: 'DN' }, { x: 0, y: 55, label: 'PL' }, { x: 0, y: 75, label: 'MR' }, { x: 0, y: 95, label: 'D0' }, { x: 0, y: 115, label: 'D1' }, { x: 0, y: 135, label: 'D2' }, { x: 0, y: 155, label: 'D3' }], outputs: [{ x: 120, y: 25, label: 'Q0' }, { x: 120, y: 50, label: 'Q1' }, { x: 120, y: 75, label: 'Q2' }, { x: 120, y: 100, label: 'Q3' }, { x: 120, y: 130, label: 'TCU' }, { x: 120, y: 155, label: 'TCD' }], name: 'u_cnt' },
      { id: 'u_dec', type: 'IC7447', x: 200, y: 300, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'u_dec' },
      { id: 'u_disp', type: 'Display', x: 200, y: 500, width: 100, height: 180, label: 'Units Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'u_disp' },

      // Tens
      { id: 't_cnt', type: 'IC74192', x: 400, y: 100, width: 120, height: 180, label: 'Tens (74192)', inputs: [{ x: 0, y: 15, label: 'UP' }, { x: 0, y: 35, label: 'DN' }, { x: 0, y: 55, label: 'PL' }, { x: 0, y: 75, label: 'MR' }, { x: 0, y: 95, label: 'D0' }, { x: 0, y: 115, label: 'D1' }, { x: 0, y: 135, label: 'D2' }, { x: 0, y: 155, label: 'D3' }], outputs: [{ x: 120, y: 25, label: 'Q0' }, { x: 120, y: 50, label: 'Q1' }, { x: 120, y: 75, label: 'Q2' }, { x: 120, y: 100, label: 'Q3' }, { x: 120, y: 130, label: 'TCU' }, { x: 120, y: 155, label: 'TCD' }], name: 't_cnt' },
      { id: 't_dec', type: 'IC7447', x: 400, y: 300, width: 120, height: 180, label: '74LS47', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 40, label: 'B' }, { x: 0, y: 65, label: 'C' }, { x: 0, y: 90, label: 'D' }], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 't_dec' },
      { id: 't_disp', type: 'Display', x: 400, y: 500, width: 100, height: 180, label: 'Tens Display', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 't_disp' },
    ] as Shape[],
    connectors: [
      // Units Logic
      { id: 'c_clk_uup', startShapeId: 'clk', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_high_udn', startShapeId: 'high', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_high_upl', startShapeId: 'high', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_umr', startShapeId: 'low', endShapeId: 'u_cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_uq0_ua', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_uq1_ub', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_uq2_uc', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_uq3_ud', startShapeId: 'u_cnt', endShapeId: 'u_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_udec_udisp_${i}`, startShapeId: 'u_dec', endShapeId: 'u_disp', startOutputIndex: i, endInputIndex: i })),

      // Tens Logic
      { id: 'c_utcu_tup', startShapeId: 'u_cnt', endShapeId: 't_cnt', startOutputIndex: 4, endInputIndex: 0 },
      { id: 'c_high_tdn', startShapeId: 'high', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_high_tpl', startShapeId: 'high', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c_low_tmr', startShapeId: 'low', endShapeId: 't_cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c_tq0_ta', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_tq1_tb', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_tq2_tc', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_tq3_td', startShapeId: 't_cnt', endShapeId: 't_dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_tdec_tdisp_${i}`, startShapeId: 't_dec', endShapeId: 't_disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  '74161: Basic 4-Bit Counter': {
    fileName: '74161 Basic Counter',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74161: Basic 4-Bit Binary Counter', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Contador binario sincrónico de 4 bits con funciones de carga y limpieza.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 1 },
      { id: 'high', type: 'HighConstant', x: 50, y: 180, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'cnt', type: 'IC74161', x: 200, y: 100, width: 120, height: 220, label: '74LS161', inputs: [{ x: 0, y: 15, label: 'CLK' }, { x: 0, y: 35, label: 'CLR' }, { x: 0, y: 55, label: 'LD' }, { x: 0, y: 75, label: 'ENP' }, { x: 0, y: 95, label: 'ENT' }, { x: 0, y: 115, label: 'D0' }, { x: 0, y: 135, label: 'D1' }, { x: 0, y: 155, label: 'D2' }, { x: 0, y: 175, label: 'D3' }], outputs: [{ x: 120, y: 25, label: 'Q0' }, { x: 120, y: 65, label: 'Q1' }, { x: 120, y: 105, label: 'Q2' }, { x: 120, y: 145, label: 'Q3' }, { x: 120, y: 185, label: 'RCO' }], name: 'cnt' },
      { id: 'led0', type: 'OutPutL', x: 400, y: 80, width: 40, height: 40, label: 'Q0', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: 'led0' },
      { id: 'led1', type: 'OutPutL', x: 400, y: 130, width: 40, height: 40, label: 'Q1', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: 'led1' },
      { id: 'led2', type: 'OutPutL', x: 400, y: 180, width: 40, height: 40, label: 'Q2', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: 'led2' },
      { id: 'led3', type: 'OutPutL', x: 400, y: 230, width: 40, height: 40, label: 'Q3', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: 'led3' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c6', startShapeId: 'cnt', endShapeId: 'led0', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'cnt', endShapeId: 'led1', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'cnt', endShapeId: 'led2', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c9', startShapeId: 'cnt', endShapeId: 'led3', startOutputIndex: 3, endInputIndex: 0 },
    ]
  },
  '74161: Modulo-10 Counter': {
    fileName: '74161 Mod-10',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74161: Modulo-10 Counter (0-9)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Configuración del 74161 para contar solo hasta 9 y reiniciarse, formando un contador de décadas.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 2 },
      { id: 'high', type: 'HighConstant', x: 50, y: 180, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'cnt', type: 'IC74161', x: 200, y: 100, width: 120, height: 220, label: '74LS161', inputs: [{ x: 0, y: 15, label: 'CLK' }, { x: 0, y: 35, label: 'CLR' }, { x: 0, y: 55, label: 'LD' }, { x: 0, y: 75, label: 'ENP' }, { x: 0, y: 95, label: 'ENT' }, { x: 0, y: 115, label: 'D0' }, { x: 0, y: 135, label: 'D1' }, { x: 0, y: 155, label: 'D2' }, { x: 0, y: 175, label: 'D3' }], outputs: [{ x: 120, y: 25, label: 'Q0' }, { x: 120, y: 65, label: 'Q1' }, { x: 120, y: 105, label: 'Q2' }, { x: 120, y: 145, label: 'Q3' }, { x: 120, y: 185, label: 'RCO' }], name: 'cnt' },
      { id: 'nand', type: 'NAND', x: 400, y: 150, width: 60, height: 40, label: 'Reset Logic', inputs: [{ x: 0, y: 10, label: 'Q1' }, { x: 0, y: 30, label: 'Q3' }], outputs: [{ x: 60, y: 20, label: 'CLR' }], name: 'nand' },
      { id: 'disp', type: 'DisplayBCD', x: 550, y: 100, width: 100, height: 180, label: 'Display', inputs: [{ x: 0, y: 15, label: 'D0' }, { x: 0, y: 35, label: 'D1' }, { x: 0, y: 55, label: 'D2' }, { x: 0, y: 75, label: 'D3' }], outputs: [], name: 'disp' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'nand', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c6', startShapeId: 'cnt', endShapeId: 'nand', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'cnt', endShapeId: 'nand', startOutputIndex: 3, endInputIndex: 1 },
      { id: 'c8', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c9', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c10', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c11', startShapeId: 'cnt', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '74138: 3-to-8 Decoder Demo': {
    fileName: '74138 Decoder',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74138: 3-to-8 Decoder Demo', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Decodificador que activa una de sus 8 salidas basándose en una dirección de 3 bits.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'sw0', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw0' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 140, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 200, width: 80, height: 40, label: 'C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw2' },
      { id: 'high', type: 'HighConstant', x: 50, y: 260, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 320, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'dec', type: 'IC74138', x: 200, y: 100, width: 120, height: 180, label: '74LS138', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 35, label: 'B' }, { x: 0, y: 55, label: 'C' }, { x: 0, y: 75, label: 'G1' }, { x: 0, y: 95, label: 'G2A' }, { x: 0, y: 115, label: 'G2B' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Y${i}` })), name: 'dec' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led${i}`, type: 'OutPutL', x: 400, y: 50 + i * 40, width: 30, height: 30, label: `Y${i}`, inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: `led${i}` })),
    ] as Shape[],
    connectors: [
      { id: 'c0', startShapeId: 'sw0', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c1', startShapeId: 'sw1', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw2', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c4', startShapeId: 'low', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c5', startShapeId: 'low', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 5 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl${i}`, startShapeId: 'dec', endShapeId: `led${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '74138: 2-to-4 Decoder': {
    fileName: '74138 2-to-4',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74138: 2-to-4 Decoder with Enable', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Uso parcial del 74138 para decodificar 2 bits en 4 salidas, ideal para selección de periféricos.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'swA', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swA' },
      { id: 'swB', type: 'ToggleSwitch', x: 50, y: 140, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swB' },
      { id: 'swE', type: 'ToggleSwitch', x: 50, y: 200, width: 80, height: 40, label: 'Enable', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swE' },
      { id: 'low', type: 'LowConstant', x: 50, y: 260, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'dec', type: 'IC74138', x: 200, y: 100, width: 120, height: 180, label: '74LS138', inputs: [{ x: 0, y: 15, label: 'A' }, { x: 0, y: 35, label: 'B' }, { x: 0, y: 55, label: 'C' }, { x: 0, y: 75, label: 'G1' }, { x: 0, y: 95, label: 'G2A' }, { x: 0, y: 115, label: 'G2B' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Y${i}` })), name: 'dec' },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `led${i}`, type: 'OutPutL', x: 400, y: 80 + i * 50, width: 40, height: 40, label: `Y${i}`, inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: `led${i}` })),
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'swA', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'swB', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'low', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'swE', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'low', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c6', startShapeId: 'low', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 5 },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cl${i}`, startShapeId: 'dec', endShapeId: `led${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '74153: Dual 4-to-1 Mux Demo': {
    fileName: '74153 Mux',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74153: Dual 4-to-1 Mux Demo', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Selector de datos dual que permite elegir una de cuatro entradas para cada salida.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `sw${i}`, type: 'ToggleSwitch', x: 50, y: 80 + i * 50, width: 80, height: 40, label: `D${i}`, inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: `sw${i}` })),
      { id: 'swA', type: 'ToggleSwitch', x: 50, y: 300, width: 80, height: 40, label: 'Select A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swA' },
      { id: 'swB', type: 'ToggleSwitch', x: 50, y: 360, width: 80, height: 40, label: 'Select B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swB' },
      { id: 'low', type: 'LowConstant', x: 50, y: 420, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'mux', type: 'IC74153', x: 250, y: 100, width: 120, height: 260, label: '74LS153', inputs: [...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `1D${i}` })), { x: 0, y: 95, label: '1G' }, ...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 115 + i * 20, label: `2D${i}` })), { x: 0, y: 195, label: '2G' }, { x: 0, y: 215, label: 'A' }, { x: 0, y: 235, label: 'B' }], outputs: [{ x: 120, y: 25, label: '1Y' }, { x: 120, y: 125, label: '2Y' }], name: 'mux' },
      { id: 'led', type: 'OutPutL', x: 450, y: 100, width: 50, height: 50, label: 'Output Y', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'led' },
    ] as Shape[],
    connectors: [
      ...Array.from({ length: 4 }, (_, i) => ({ id: `c${i}`, startShapeId: `sw${i}`, endShapeId: 'mux', startOutputIndex: 0, endInputIndex: i })),
      { id: 'c4', startShapeId: 'low', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 4 },
      { id: 'c5', startShapeId: 'swA', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'c6', startShapeId: 'swB', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 11 },
      { id: 'c7', startShapeId: 'mux', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74153: XOR Implementation': {
    fileName: '74153 XOR',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74153: XOR Gate Implementation', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Demostración de cómo implementar funciones lógicas complejas usando un multiplexor.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'swA', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swA' },
      { id: 'swB', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'Input B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swB' },
      { id: 'high', type: 'HighConstant', x: 50, y: 220, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 280, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'mux', type: 'IC74153', x: 250, y: 100, width: 120, height: 260, label: '74LS153', inputs: [...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `1D${i}` })), { x: 0, y: 95, label: '1G' }, ...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 115 + i * 20, label: `2D${i}` })), { x: 0, y: 195, label: '2G' }, { x: 0, y: 215, label: 'A' }, { x: 0, y: 235, label: 'B' }], outputs: [{ x: 120, y: 25, label: '1Y' }, { x: 120, y: 125, label: '2Y' }], name: 'mux' },
      { id: 'led', type: 'OutPutL', x: 450, y: 100, width: 50, height: 50, label: 'A XOR B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'led' },
    ] as Shape[],
    connectors: [
      { id: 'c0', startShapeId: 'low', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 0 }, // D0=0
      { id: 'c1', startShapeId: 'high', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 1 }, // D1=1
      { id: 'c2', startShapeId: 'high', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 2 }, // D2=1
      { id: 'c3', startShapeId: 'low', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 3 }, // D3=0
      { id: 'c4', startShapeId: 'low', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 4 }, // G=0
      { id: 'c5', startShapeId: 'swA', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 10 }, // Select A
      { id: 'c6', startShapeId: 'swB', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 11 }, // Select B
      { id: 'c7', startShapeId: 'mux', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74HC595: 8-Bit Serial-to-Parallel': {
    fileName: '74HC595 Serial-Parallel',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74HC595: 8-Bit Serial-to-Parallel', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Registro de desplazamiento que convierte datos serie en paralelo, ahorrando pines de salida.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'swData', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'Data (DS)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swData' },
      { id: 'swClk', type: 'PushButton', x: 50, y: 140, width: 80, height: 40, label: 'Shift (SHCP)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swClk' },
      { id: 'swLatch', type: 'PushButton', x: 50, y: 200, width: 80, height: 40, label: 'Latch (STCP)', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swLatch' },
      { id: 'high', type: 'HighConstant', x: 50, y: 260, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 320, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'sr', type: 'IC74HC595', x: 200, y: 100, width: 120, height: 200, label: '74HC595', inputs: [{ x: 0, y: 15, label: 'DS' }, { x: 0, y: 35, label: 'SHCP' }, { x: 0, y: 55, label: 'STCP' }, { x: 0, y: 75, label: 'OE' }, { x: 0, y: 95, label: 'MR' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Q${i}` })), name: 'sr' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led${i}`, type: 'OutPutL', x: 400, y: 50 + i * 40, width: 30, height: 30, label: `Q${i}`, inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: `led${i}` })),
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'swData', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'swClk', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'swLatch', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'low', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 4 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl${i}`, startShapeId: 'sr', endShapeId: `led${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '74HC595: Running Light': {
    fileName: '74HC595 Running Light',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74HC595: Running Light Effect', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Efecto de luces secuenciales creado desplazando un bit a través del registro 74HC595.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', frequency: 2 },
      { id: 'swData', type: 'ToggleSwitch', x: 50, y: 180, width: 80, height: 40, label: 'Data In', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swData' },
      { id: 'high', type: 'HighConstant', x: 50, y: 260, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 320, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'sr', type: 'IC74HC595', x: 200, y: 100, width: 120, height: 200, label: '74HC595', inputs: [{ x: 0, y: 15, label: 'DS' }, { x: 0, y: 35, label: 'SHCP' }, { x: 0, y: 55, label: 'STCP' }, { x: 0, y: 75, label: 'OE' }, { x: 0, y: 95, label: 'MR' }], outputs: Array.from({ length: 8 }, (_, i) => ({ x: 120, y: 15 + i * 20, label: `Q${i}` })), name: 'sr' },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `led${i}`, type: 'OutPutL', x: 400, y: 50 + i * 40, width: 30, height: 30, label: `Q${i}`, inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: `led${i}` })),
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'swData', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'clk', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'clk', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'low', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 3 },
      { id: 'c5', startShapeId: 'high', endShapeId: 'sr', startOutputIndex: 0, endInputIndex: 4 },
      ...Array.from({ length: 8 }, (_, i) => ({ id: `cl${i}`, startShapeId: 'sr', endShapeId: `led${i}`, startOutputIndex: i, endInputIndex: 0 })),
    ]
  },
  '7485: 4-Bit Magnitude Comparator': {
    fileName: '7485 Comparator',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '7485: 4-Bit Magnitude Comparator', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Compara dos números binarios de 4 bits y determina si A es mayor, menor o igual a B.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      ...Array.from({ length: 4 }, (_, i) => ({ id: `swA${i}`, type: 'ToggleSwitch', x: 50, y: 80 + i * 50, width: 80, height: 40, label: `A${i}`, inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: `swA${i}` })),
      ...Array.from({ length: 4 }, (_, i) => ({ id: `swB${i}`, type: 'ToggleSwitch', x: 150, y: 80 + i * 50, width: 80, height: 40, label: `B${i}`, inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: `swB${i}` })),
      { id: 'high', type: 'HighConstant', x: 50, y: 300, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 150, y: 300, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'comp', type: 'IC7485', x: 300, y: 100, width: 120, height: 260, label: '74LS85', inputs: [{ x: 0, y: 15, label: 'A0' }, { x: 0, y: 35, label: 'A1' }, { x: 0, y: 55, label: 'A2' }, { x: 0, y: 75, label: 'A3' }, { x: 0, y: 105, label: 'B0' }, { x: 0, y: 125, label: 'B1' }, { x: 0, y: 145, label: 'B2' }, { x: 0, y: 165, label: 'B3' }, { x: 0, y: 185, label: 'I_A<B' }, { x: 0, y: 205, label: 'I_A=B' }, { x: 0, y: 225, label: 'I_A>B' }], outputs: [{ x: 120, y: 50, label: 'A<B' }, { x: 120, y: 100, label: 'A=B' }, { x: 120, y: 150, label: 'A>B' }], name: 'comp' },
      { id: 'ledLT', type: 'OutPutL', x: 500, y: 130, width: 50, height: 50, label: 'A < B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledLT' },
      { id: 'ledEQ', type: 'OutPutL', x: 500, y: 180, width: 50, height: 50, label: 'A = B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledEQ' },
      { id: 'ledGT', type: 'OutPutL', x: 500, y: 230, width: 50, height: 50, label: 'A > B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledGT' },
    ] as Shape[],
    connectors: [
      ...Array.from({ length: 4 }, (_, i) => ({ id: `ca${i}`, startShapeId: `swA${i}`, endShapeId: 'comp', startOutputIndex: 0, endInputIndex: i })),
      ...Array.from({ length: 4 }, (_, i) => ({ id: `cb${i}`, startShapeId: `swB${i}`, endShapeId: 'comp', startOutputIndex: 0, endInputIndex: 4 + i })),
      { id: 'cLT', startShapeId: 'low', endShapeId: 'comp', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'cEQ', startShapeId: 'high', endShapeId: 'comp', startOutputIndex: 0, endInputIndex: 9 },
      { id: 'cGT', startShapeId: 'low', endShapeId: 'comp', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'coLT', startShapeId: 'comp', endShapeId: 'ledLT', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'coEQ', startShapeId: 'comp', endShapeId: 'ledEQ', startOutputIndex: 1, endInputIndex: 0 },
      { id: 'coGT', startShapeId: 'comp', endShapeId: 'ledGT', startOutputIndex: 2, endInputIndex: 0 },
    ]
  },
  '7485: 8-Bit Magnitude Comparator': {
    fileName: '7485 8-Bit',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '7485: 8-Bit Magnitude Comparator (Cascaded)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Cascada de dos comparadores 7485 para procesar números de 8 bits.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'high', type: 'HighConstant', x: 50, y: 100, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 160, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'comp1', type: 'IC7485', x: 200, y: 100, width: 120, height: 260, label: 'LSB (7485)', inputs: [{ x: 0, y: 15, label: 'A0' }, { x: 0, y: 35, label: 'A1' }, { x: 0, y: 55, label: 'A2' }, { x: 0, y: 75, label: 'A3' }, { x: 0, y: 105, label: 'B0' }, { x: 0, y: 125, label: 'B1' }, { x: 0, y: 145, label: 'B2' }, { x: 0, y: 165, label: 'B3' }, { x: 0, y: 185, label: 'I_A<B' }, { x: 0, y: 205, label: 'I_A=B' }, { x: 0, y: 225, label: 'I_A>B' }], outputs: [{ x: 120, y: 50, label: 'A<B' }, { x: 120, y: 100, label: 'A=B' }, { x: 120, y: 150, label: 'A>B' }], name: 'comp1' },
      { id: 'comp2', type: 'IC7485', x: 400, y: 100, width: 120, height: 260, label: 'MSB (7485)', inputs: [{ x: 0, y: 15, label: 'A4' }, { x: 0, y: 35, label: 'A5' }, { x: 0, y: 65, label: 'A6' }, { x: 0, y: 85, label: 'A7' }, { x: 0, y: 105, label: 'B4' }, { x: 0, y: 125, label: 'B5' }, { x: 0, y: 145, label: 'B6' }, { x: 0, y: 165, label: 'B7' }, { x: 0, y: 185, label: 'I_A<B' }, { x: 0, y: 205, label: 'I_A=B' }, { x: 0, y: 225, label: 'I_A>B' }], outputs: [{ x: 120, y: 50, label: 'A<B' }, { x: 120, y: 100, label: 'A=B' }, { x: 120, y: 150, label: 'A>B' }], name: 'comp2' },
      { id: 'ledEQ', type: 'OutPutL', x: 600, y: 180, width: 50, height: 50, label: '8-Bit A=B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledEQ' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'low', endShapeId: 'comp1', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'c2', startShapeId: 'high', endShapeId: 'comp1', startOutputIndex: 0, endInputIndex: 9 },
      { id: 'c3', startShapeId: 'low', endShapeId: 'comp1', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'c4', startShapeId: 'comp1', endShapeId: 'comp2', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'c5', startShapeId: 'comp1', endShapeId: 'comp2', startOutputIndex: 1, endInputIndex: 9 },
      { id: 'c6', startShapeId: 'comp1', endShapeId: 'comp2', startOutputIndex: 2, endInputIndex: 10 },
      { id: 'c7', startShapeId: 'comp2', endShapeId: 'ledEQ', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  '74181: 4-Bit ALU Arithmetic': {
    fileName: '74181 Arithmetic',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74181: 4-Bit ALU Arithmetic (ADD)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'Unidad Aritmético Lógica realizando operaciones de suma con acarreo.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'swA', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swA' },
      { id: 'swB', type: 'ToggleSwitch', x: 50, y: 140, width: 80, height: 40, label: 'Input B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swB' },
      { id: 'high', type: 'HighConstant', x: 50, y: 200, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'low', type: 'LowConstant', x: 50, y: 260, width: 40, height: 40, label: '0', inputs: [], outputs: [{ x: 40, y: 20, label: '0' }], name: 'low' },
      { id: 'alu', type: 'IC74181', x: 200, y: 100, width: 140, height: 300, label: '74LS181', inputs: [{ x: 0, y: 20, label: 'A' }, { x: 0, y: 60, label: 'B' }, { x: 0, y: 100, label: 'S' }, { x: 0, y: 140, label: 'M' }, { x: 0, y: 180, label: 'Cn' }], outputs: [{ x: 140, y: 40, label: 'F' }, { x: 140, y: 80, label: 'Cn+4' }, { x: 140, y: 120, label: 'A=B' }], name: 'alu' },
      { id: 'ledF', type: 'OutPutL', x: 400, y: 120, width: 50, height: 50, label: 'Result F', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledF' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'swA', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'swB', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 2 }, // S=1 (ADD)
      { id: 'c4', startShapeId: 'low', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 3 },  // M=0 (Arithmetic)
      { id: 'c5', startShapeId: 'high', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 4 }, // Cn=1 (No carry)
      { id: 'c6', startShapeId: 'alu', endShapeId: 'ledF', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '74181: 4-Bit ALU Logic': {
    fileName: '74181 Logic',
    shapes: [
      { id: 'title', type: 'Text', x: 50, y: 10, width: 400, height: 40, label: '74181: 4-Bit ALU Logic (OR)', inputs: [], outputs: [], name: 'title', color: '#000000', font: 'bold 18px Inter' },
      { id: 'desc', type: 'Text', x: 50, y: 45, width: 600, height: 30, label: 'La ALU 74181 configurada para realizar operaciones lógicas bit a bit como OR.', inputs: [], outputs: [], name: 'desc', color: '#4b5563', font: '14px Inter' },
      { id: 'swA', type: 'ToggleSwitch', x: 50, y: 80, width: 80, height: 40, label: 'Input A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swA' },
      { id: 'swB', type: 'ToggleSwitch', x: 50, y: 140, width: 80, height: 40, label: 'Input B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'swB' },
      { id: 'high', type: 'HighConstant', x: 50, y: 200, width: 40, height: 40, label: '1', inputs: [], outputs: [{ x: 40, y: 20, label: '1' }], name: 'high' },
      { id: 'alu', type: 'IC74181', x: 200, y: 100, width: 140, height: 300, label: '74LS181', inputs: [{ x: 0, y: 20, label: 'A' }, { x: 0, y: 60, label: 'B' }, { x: 0, y: 100, label: 'S' }, { x: 0, y: 140, label: 'M' }, { x: 0, y: 180, label: 'Cn' }], outputs: [{ x: 140, y: 40, label: 'F' }, { x: 140, y: 80, label: 'Cn+4' }, { x: 140, y: 120, label: 'A=B' }], name: 'alu' },
      { id: 'ledF', type: 'OutPutL', x: 400, y: 120, width: 50, height: 50, label: 'A OR B', inputs: [{ x: 0, y: 25, label: 'In' }], outputs: [], name: 'ledF' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'swA', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'swB', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'high', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 2 }, // S=1 (OR)
      { id: 'c4', startShapeId: 'high', endShapeId: 'alu', startOutputIndex: 0, endInputIndex: 3 }, // M=1 (Logic)
      { id: 'c5', startShapeId: 'alu', endShapeId: 'ledF', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Transistor Switch (NPN)': {
    fileName: 'Transistor Switch',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 150, width: 60, height: 50, label: '9V Battery', inputs: [], outputs: [{ x: 60, y: 15, label: '+', value: 1, name: 'pos' }, { x: 60, y: 35, label: '-', value: 0, name: 'neg' }], name: 'bat' },
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 50, width: 100, height: 50, label: 'Switch', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'res', type: 'Resistor', x: 200, y: 50, width: 60, height: 50, label: '1kΩ', inputs: [{ x: 0, y: 25, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 25, label: '2', value: 0, name: 'p2' }], name: 'res' },
      { id: 'q1', type: 'Transistor_NPN', x: 300, y: 100, width: 60, height: 60, label: '2N2222', inputs: [{ x: 0, y: 25, label: 'B', value: 0, name: 'base' }, { x: 30, y: 0, label: 'C', value: 0, name: 'collector' }], outputs: [{ x: 30, y: 60, label: 'E', value: 0, name: 'emitter' }], name: 'q1' },
      { id: 'led', type: 'LED', x: 450, y: 115, width: 60, height: 50, label: 'LED', inputs: [{ x: 0, y: 25, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 25, label: '2', value: 0, name: 'p2' }], name: 'led' },
      { id: 'gnd', type: 'GND', x: 550, y: 125, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 30, y: 0, label: 'GND', value: 0, name: 'gnd' }], name: 'gnd' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 600, height: 50, label: 'Transistor Switch: The switch controls the base of the NPN transistor.\nWhen base is HIGH, current flows from Collector to Emitter, lighting the LED.', inputs: [], outputs: [], name: 'desc', color: '#eab308', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'res', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'res', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'bat', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'q1', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'led', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Relay Control Circuit': {
    fileName: 'Relay Control',
    shapes: [
      { id: 'bat1', type: 'Battery', x: 50, y: 50, width: 60, height: 50, label: '5V Bat', inputs: [], outputs: [{ x: 60, y: 15, label: '+', value: 1, name: 'pos' }, { x: 60, y: 35, label: '-', value: 0, name: 'neg' }], name: 'bat1' },
      { id: 'sw', type: 'PushButton', x: 150, y: 50, width: 100, height: 50, label: 'Activate', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 0, name: 'out' }], name: 'sw' },
      { id: 'relay', type: 'Relay', x: 300, y: 50, width: 100, height: 90, label: 'Relay', inputs: [{ x: 0, y: 15, label: 'C1', value: 0, name: 'coil1' }, { x: 0, y: 45, label: 'C2', value: 0, name: 'coil2' }, { x: 0, y: 75, label: 'COM', value: 0, name: 'com' }], outputs: [{ x: 100, y: 30, label: 'NO', value: 0, name: 'no' }, { x: 100, y: 60, label: 'NC', value: 0, name: 'nc' }], name: 'relay' },
      { id: 'bat2', type: 'Battery', x: 150, y: 200, width: 60, height: 50, label: '12V Bat', inputs: [], outputs: [{ x: 60, y: 15, label: '+', value: 1, name: 'pos' }, { x: 60, y: 35, label: '-', value: 0, name: 'neg' }], name: 'bat2' },
      { id: 'motor', type: 'Motor', x: 450, y: 50, width: 100, height: 100, label: 'DC Motor', inputs: [{ x: 0, y: 50, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'motor' },
      { id: 'gnd1', type: 'GND', x: 300, y: 10, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 30, y: 0, label: 'GND', value: 0, name: 'gnd' }], name: 'gnd1' },
      { id: 't1', type: 'Text', x: 50, y: 300, width: 600, height: 50, label: 'Relay Control: A low-power circuit (5V) controls a high-power load (12V Motor).\nWhen the button is pressed, the relay coil activates, closing the NO contact.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'bat1', endShapeId: 'sw', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'gnd1', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'bat2', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c5', startShapeId: 'relay', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Voltage Regulator Circuit': {
    fileName: 'Voltage Regulator',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 50, label: '12V Bat', inputs: [], outputs: [{ x: 60, y: 15, label: '+', value: 1, name: 'pos' }, { x: 60, y: 35, label: '-', value: 0, name: 'neg' }], name: 'bat' },
      { id: 'reg', type: 'Regulator', x: 200, y: 100, width: 100, height: 60, label: '7805', inputs: [{ x: 0, y: 15, label: 'IN', value: 0, name: 'in' }, { x: 0, y: 45, label: 'GND', value: 0, name: 'gnd' }], outputs: [{ x: 100, y: 30, label: 'OUT', value: 0, name: 'out' }], name: 'reg' },
      { id: 'led', type: 'LED', x: 400, y: 105, width: 60, height: 50, label: '5V LED', inputs: [{ x: 0, y: 25, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 25, label: '2', value: 0, name: 'p2' }], name: 'led' },
      { id: 'gnd', type: 'GND', x: 200, y: 200, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 30, y: 0, label: 'GND', value: 0, name: 'gnd' }], name: 'gnd' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 600, height: 50, label: 'Voltage Regulator: The 7805 regulator converts 12V input to a stable 5V output.\nEssential for protecting sensitive components.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'bat', endShapeId: 'reg', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'gnd', endShapeId: 'reg', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'reg', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'led', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Potentiometer Control': {
    fileName: 'Pot Control',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 50, label: '9V Bat', inputs: [], outputs: [{ x: 60, y: 15, label: '+', value: 1, name: 'pos' }, { x: 60, y: 35, label: '-', value: 0, name: 'neg' }], name: 'bat' },
      { id: 'pot', type: 'Potentiometer', x: 200, y: 100, width: 80, height: 50, label: '10kΩ Pot', inputs: [{ x: 0, y: 10, label: '1', value: 0, name: 'p1' }, { x: 0, y: 40, label: '2', value: 0, name: 'p2' }], outputs: [{ x: 80, y: 25, label: 'W', value: 0, name: 'wiper' }], name: 'pot' },
      { id: 'led', type: 'LED', x: 350, y: 100, width: 60, height: 50, label: 'LED', inputs: [{ x: 0, y: 25, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 25, label: '2', value: 0, name: 'p2' }], name: 'led' },
      { id: 'gnd', type: 'GND', x: 500, y: 100, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 30, y: 0, label: 'GND', value: 0, name: 'gnd' }], name: 'gnd' },
      { id: 't1', type: 'Text', x: 50, y: 200, width: 600, height: 50, label: 'Potentiometer Control: In this digital simulation, the wiper is HIGH only if both ends are HIGH.\nUsed here to demonstrate basic connectivity.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'bat', endShapeId: 'pot', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'bat', endShapeId: 'pot', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'pot', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'led', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'NPN Transistor LED Driver': {
    fileName: 'NPN LED Driver',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '5V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC', value: 1, name: 'vcc' }], name: 'vcc' },
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'Control', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw' },
      { id: 'rb', type: 'Resistor', x: 150, y: 100, width: 60, height: 40, label: '10k', inputs: [{ x: 0, y: 20, label: '1' }], outputs: [{ x: 60, y: 20, label: '2' }], name: 'rb' },
      { id: 'q1', type: 'Transistor_NPN', x: 250, y: 100, width: 60, height: 60, label: 'NPN', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'C' }], outputs: [{ x: 30, y: 60, label: 'E' }], name: 'q1' },
      { id: 'led', type: 'LED', x: 235, y: 30, width: 40, height: 40, label: 'LED', inputs: [{ x: 20, y: 0, label: 'A' }], outputs: [{ x: 20, y: 40, label: 'K' }], name: 'led' },
      { id: 'rc', type: 'Resistor', x: 150, y: 30, width: 60, height: 40, label: '220', inputs: [{ x: 0, y: 20, label: '1' }], outputs: [{ x: 60, y: 20, label: '2' }], name: 'rc' },
      { id: 'gnd', type: 'GND', x: 265, y: 200, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'rc', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'rc', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'led', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'sw', endShapeId: 'rb', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'rb', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'q1', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'PNP Transistor Switch': {
    fileName: 'PNP Switch',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '5V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC', value: 1, name: 'vcc' }], name: 'vcc' },
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Control', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw' },
      { id: 'rb', type: 'Resistor', x: 150, y: 150, width: 60, height: 40, label: '10k', inputs: [{ x: 0, y: 20, label: '1' }], outputs: [{ x: 60, y: 20, label: '2' }], name: 'rb' },
      { id: 'q1', type: 'Transistor_PNP', x: 250, y: 50, width: 60, height: 60, label: 'PNP', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'E' }], outputs: [{ x: 30, y: 60, label: 'C' }], name: 'q1' },
      { id: 'led', type: 'LED', x: 235, y: 150, width: 40, height: 40, label: 'LED', inputs: [{ x: 20, y: 0, label: 'A' }], outputs: [{ x: 20, y: 40, label: 'K' }], name: 'led' },
      { id: 'rc', type: 'Resistor', x: 240, y: 220, width: 60, height: 40, label: '220', inputs: [{ x: 0, y: 20, label: '1' }], outputs: [{ x: 60, y: 20, label: '2' }], name: 'rc' },
      { id: 'gnd', type: 'GND', x: 255, y: 300, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'rb', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'rb', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'q1', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'led', endShapeId: 'rc', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'rc', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Relay Self-Latching': {
    fileName: 'Relay Latch',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '12V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC', value: 1, name: 'vcc' }], name: 'vcc' },
      { id: 'sw_start', type: 'PushButton', x: 50, y: 100, width: 80, height: 40, label: 'Start', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw_start' },
      { id: 'sw_stop', type: 'PushButton', x: 50, y: 160, width: 80, height: 40, label: 'Stop', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw_stop' },
      { id: 'relay', type: 'Relay', x: 250, y: 100, width: 100, height: 90, label: 'Relay', inputs: [{ x: 0, y: 15, label: 'C1' }, { x: 0, y: 45, label: 'C2' }, { x: 0, y: 75, label: 'COM' }], outputs: [{ x: 100, y: 30, label: 'NO' }, { x: 100, y: 60, label: 'NC' }], name: 'relay' },
      { id: 'led', type: 'OutPutL', x: 400, y: 115, width: 60, height: 30, label: 'Active', inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: 'led' },
      { id: 'gnd', type: 'GND', x: 285, y: 220, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'sw_start', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw_start', endShapeId: 'sw_stop', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'sw_stop', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'relay', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'vcc', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'relay', endShapeId: 'sw_stop', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'relay', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'DC Motor with Flyback Diode': {
    fileName: 'Motor Protection',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 50, label: '12V', inputs: [], outputs: [{ x: 60, y: 15, label: '+' }, { x: 60, y: 35, label: '-' }], name: 'bat' },
      { id: 'sw', type: 'ToggleSwitch', x: 150, y: 50, width: 80, height: 40, label: 'Motor SW', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw' },
      { id: 'motor', type: 'Motor', x: 300, y: 100, width: 80, height: 80, label: 'DC Motor', inputs: [{ x: 0, y: 40, label: 'In' }], outputs: [], name: 'motor' },
      { id: 'diode', type: 'Diode', x: 280, y: 50, width: 40, height: 30, label: '1N4007', inputs: [{ x: 0, y: 15, label: 'A' }], outputs: [{ x: 40, y: 15, label: 'K' }], name: 'diode' },
      { id: 'gnd', type: 'GND', x: 450, y: 140, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'bat', endShapeId: 'sw', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'sw', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'sw', endShapeId: 'diode', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'diode', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'motor', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Voltage Divider with Potentiometer': {
    fileName: 'Voltage Divider',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '10V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC' }], name: 'vcc' },
      { id: 'pot', type: 'Potentiometer', x: 150, y: 50, width: 80, height: 50, label: '10k Pot', inputs: [{ x: 0, y: 10, label: '1' }, { x: 0, y: 40, label: '2' }], outputs: [{ x: 80, y: 25, label: 'W' }], name: 'pot' },
      { id: 'scope', type: 'Oscilloscope', x: 300, y: 50, width: 150, height: 100, label: 'V-Out', inputs: [{ x: 0, y: 50, label: 'In' }], outputs: [], name: 'scope' },
      { id: 'gnd', type: 'GND', x: 175, y: 150, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'pot', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'gnd', endShapeId: 'pot', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'pot', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '7805 Voltage Regulator Demo': {
    fileName: '7805 Demo',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 50, label: '12V', inputs: [], outputs: [{ x: 60, y: 15, label: '+' }, { x: 60, y: 35, label: '-' }], name: 'bat' },
      { id: 'reg', type: 'Regulator', x: 200, y: 100, width: 100, height: 60, label: '7805', inputs: [{ x: 0, y: 15, label: 'IN' }, { x: 0, y: 45, label: 'GND' }], outputs: [{ x: 100, y: 30, label: 'OUT' }], name: 'reg' },
      { id: 'led', type: 'OutPutL', x: 400, y: 105, width: 60, height: 30, label: '5V LED', inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: 'led' },
      { id: 'gnd', type: 'GND', x: 235, y: 200, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'bat', endShapeId: 'reg', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'gnd', endShapeId: 'reg', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'reg', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Transistor AND Gate (Discrete)': {
    fileName: 'Discrete AND',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '5V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC' }], name: 'vcc' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw2' },
      { id: 'q1', type: 'Transistor_NPN', x: 200, y: 100, width: 60, height: 60, label: 'Q1', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'C' }], outputs: [{ x: 30, y: 60, label: 'E' }], name: 'q1' },
      { id: 'q2', type: 'Transistor_NPN', x: 200, y: 180, width: 60, height: 60, label: 'Q2', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'C' }], outputs: [{ x: 30, y: 60, label: 'E' }], name: 'q2' },
      { id: 'led', type: 'OutPutL', x: 350, y: 200, width: 60, height: 30, label: 'Y', inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: 'led' },
      { id: 'gnd', type: 'GND', x: 215, y: 260, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw1', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'q1', endShapeId: 'q2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'sw2', endShapeId: 'q2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'q2', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'q2', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Transistor OR Gate (Discrete)': {
    fileName: 'Discrete OR',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: '5V', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC' }], name: 'vcc' },
      { id: 'sw1', type: 'ToggleSwitch', x: 50, y: 100, width: 80, height: 40, label: 'A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw1' },
      { id: 'sw2', type: 'ToggleSwitch', x: 50, y: 160, width: 80, height: 40, label: 'B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out' }], name: 'sw2' },
      { id: 'q1', type: 'Transistor_NPN', x: 200, y: 80, width: 60, height: 60, label: 'Q1', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'C' }], outputs: [{ x: 30, y: 60, label: 'E' }], name: 'q1' },
      { id: 'q2', type: 'Transistor_NPN', x: 200, y: 160, width: 60, height: 60, label: 'Q2', inputs: [{ x: 0, y: 25, label: 'B' }, { x: 30, y: 0, label: 'C' }], outputs: [{ x: 30, y: 60, label: 'E' }], name: 'q2' },
      { id: 'led', type: 'OutPutL', x: 350, y: 130, width: 60, height: 30, label: 'Y', inputs: [{ x: 0, y: 15, label: 'In' }], outputs: [], name: 'led' },
      { id: 'gnd', type: 'GND', x: 215, y: 260, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'vcc', endShapeId: 'q2', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'sw1', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'sw2', endShapeId: 'q2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'q1', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'q2', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c7', startShapeId: 'q1', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'q2', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Battery Charger Indicator': {
    fileName: 'Charger Indicator',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 50, label: 'Battery', inputs: [{ x: 0, y: 15, label: 'CHG' }], outputs: [{ x: 60, y: 15, label: '+' }, { x: 60, y: 35, label: '-' }], name: 'bat' },
      { id: 'vcc', type: 'VCC', x: 50, y: 30, width: 30, height: 30, label: 'Charger', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC' }], name: 'vcc' },
      { id: 'diode', type: 'Diode', x: 150, y: 30, width: 40, height: 30, label: '1N4001', inputs: [{ x: 0, y: 15, label: 'A' }], outputs: [{ x: 40, y: 15, label: 'K' }], name: 'diode' },
      { id: 'led', type: 'LED', x: 250, y: 30, width: 40, height: 40, label: 'Charging', inputs: [{ x: 0, y: 20, label: 'A' }], outputs: [{ x: 40, y: 20, label: 'K' }], name: 'led' },
      { id: 'res', type: 'Resistor', x: 350, y: 30, width: 60, height: 40, label: '1k', inputs: [{ x: 0, y: 20, label: '1' }], outputs: [{ x: 60, y: 20, label: '2' }], name: 'res' },
      { id: 'gnd', type: 'GND', x: 450, y: 100, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'diode', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'diode', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'led', endShapeId: 'res', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'res', endShapeId: 'bat', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'bat', endShapeId: 'gnd', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  'Emergency Light Circuit': {
    fileName: 'Emergency Light',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 30, height: 30, label: 'Mains', inputs: [], outputs: [{ x: 15, y: 30, label: 'VCC' }], name: 'vcc' },
      { id: 'relay', type: 'Relay', x: 200, y: 50, width: 100, height: 90, label: 'Relay', inputs: [{ x: 0, y: 15, label: 'C1' }, { x: 0, y: 45, label: 'C2' }, { x: 0, y: 75, label: 'COM' }], outputs: [{ x: 100, y: 30, label: 'NO' }, { x: 100, y: 60, label: 'NC' }], name: 'relay' },
      { id: 'bat', type: 'Battery', x: 50, y: 150, width: 60, height: 50, label: 'Backup', inputs: [], outputs: [{ x: 60, y: 15, label: '+' }], name: 'bat' },
      { id: 'led', type: 'OutPutL', x: 400, y: 100, width: 80, height: 40, label: 'Emergency LED', inputs: [{ x: 0, y: 20, label: 'In' }], outputs: [], name: 'led' },
      { id: 'gnd', type: 'GND', x: 215, y: 200, width: 30, height: 30, label: 'GND', inputs: [], outputs: [{ x: 15, y: 0, label: 'GND' }], name: 'gnd' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'vcc', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'gnd', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'bat', endShapeId: 'relay', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c4', startShapeId: 'relay', endShapeId: 'led', startOutputIndex: 1, endInputIndex: 0 },
    ]
  },
  'Oscilloscope: Sine & Square': {
    fileName: 'Oscilloscope: Sine & Square',
    shapes: [
      { id: 'v1', type: 'AC_Voltage_Source', x: 50, y: 50, width: 60, height: 60, label: 'Sine 1kHz', inputs: [], outputs: [{ x: 60, y: 30, label: '+', value: 0, name: 'p1' }], name: 'v1', color: 'gray', voltage: 5, frequency: 1000 },
      { id: 'v2', type: 'Step_Voltage_Source', x: 50, y: 150, width: 60, height: 60, label: 'Square 500Hz', inputs: [], outputs: [{ x: 60, y: 30, label: '+', value: 0, name: 'p1' }], name: 'v2', color: 'gray', voltage: 5, frequency: 500, dutyCycle: 50 },
      { id: 'scope', type: 'Oscilloscope', x: 250, y: 50, width: 120, height: 80, label: 'Scope', inputs: [{ x: 0, y: 20, label: 'CH1', value: 0, name: 'ch1' }, { x: 0, y: 40, label: 'CH2', value: 0, name: 'ch2' }, { x: 0, y: 60, label: 'CH3', value: 0, name: 'ch3' }, { x: 0, y: 80, label: 'CH4', value: 0, name: 'ch4' }], outputs: [], name: 'scope', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 400, height: 30, label: 'Oscilloscope monitoring Sine and Square waves.', inputs: [], outputs: [], name: 'desc', color: '#e5e7eb', font: '14px Inter' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'v1', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'v2', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 1 },
    ]
  },
  'Comparator Monitoring': {
    fileName: 'Comparator Monitoring',
    shapes: [
      { id: 'v1', type: 'AC_Voltage_Source', x: 50, y: 50, width: 60, height: 60, label: 'Signal', inputs: [], outputs: [{ x: 60, y: 30, label: '+', value: 0, name: 'p1' }], name: 'v1', color: 'gray', voltage: 5, frequency: 1000 },
      { id: 'v2', type: 'DC_Voltage_Source', x: 50, y: 150, width: 60, height: 60, label: 'Ref 2.5V', inputs: [], outputs: [{ x: 60, y: 30, label: '+', value: 2.5, name: 'p1' }], name: 'v2', color: 'gray', voltage: 2.5 },
      { id: 'cmp', type: 'Comparator', x: 200, y: 80, width: 100, height: 100, label: 'Comparator', inputs: [{ x: 0, y: 25, label: '+', value: 0, name: 'pos' }, { x: 0, y: 75, label: '-', value: 0, name: 'neg' }], outputs: [{ x: 100, y: 50, label: 'Y', value: 0, name: 'out' }], name: 'cmp', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 350, y: 50, width: 120, height: 80, label: 'Scope', inputs: [{ x: 0, y: 20, label: 'CH1', value: 0, name: 'ch1' }, { x: 0, y: 40, label: 'CH2', value: 0, name: 'ch2' }, { x: 0, y: 60, label: 'CH3', value: 0, name: 'ch3' }, { x: 0, y: 80, label: 'CH4', value: 0, name: 'ch4' }], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'v1', endShapeId: 'cmp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'v2', endShapeId: 'cmp', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'v1', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'cmp', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 1 },
    ]
  },
  '4-Bit Adder Monitor': {
    fileName: '4-Bit Adder Monitor',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 50, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 2 },
      { id: 'adder', type: 'Adder_4bit', x: 200, y: 50, width: 160, height: 60, label: '4-Bit Adder', inputs: [
        { x: 20, y: 0, label: 'A0', value: 0, name: 'a0' }, { x: 50, y: 0, label: 'A1', value: 0, name: 'a1' }, { x: 80, y: 0, label: 'A2', value: 0, name: 'a2' }, { x: 110, y: 0, label: 'A3', value: 0, name: 'a3' },
        { x: 20, y: 60, label: 'B0', value: 1, name: 'b0' }, { x: 50, y: 60, label: 'B1', value: 0, name: 'b1' }, { x: 80, y: 60, label: 'B2', value: 0, name: 'b2' }, { x: 110, y: 60, label: 'B3', value: 0, name: 'b3' },
        { x: 0, y: 30, label: 'Ci', value: 0, name: 'cin' }
      ], outputs: [
        { x: 20, y: 60, label: 'S0', value: 0, name: 's0' }, { x: 50, y: 60, label: 'S1', value: 0, name: 's1' }, { x: 80, y: 60, label: 'S2', value: 0, name: 's2' }, { x: 110, y: 60, label: 'S3', value: 0, name: 's3' },
        { x: 160, y: 30, label: 'Co', value: 0, name: 'cout' }
      ], name: 'adder', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 120, height: 80, label: 'Scope', inputs: [{ x: 0, y: 20, label: 'CH1', value: 0, name: 'ch1' }, { x: 0, y: 40, label: 'CH2', value: 0, name: 'ch2' }, { x: 0, y: 60, label: 'CH3', value: 0, name: 'ch3' }, { x: 0, y: 80, label: 'CH4', value: 0, name: 'ch4' }], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'clk', endShapeId: 'adder', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'adder', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'adder', endShapeId: 'scope', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'adder', endShapeId: 'scope', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c5', startShapeId: 'adder', endShapeId: 'scope', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  'MOSFET Switch Circuit': {
    fileName: 'MOSFET Switch',
    shapes: [
      { id: 'v1', type: 'DC_Voltage_Source', x: 50, y: 50, width: 60, height: 60, label: '12V', inputs: [], outputs: [{ x: 60, y: 30, label: '+', value: 12, name: 'p1' }], name: 'v1', color: 'gray', voltage: 12 },
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 150, width: 80, height: 40, label: 'Control', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw', color: 'gray' },
      { id: 'mos', type: 'MOSFET_N', x: 200, y: 100, width: 70, height: 100, label: 'IRF530', inputs: [{ x: 0, y: 50, label: 'G', value: 0, name: 'gate' }], outputs: [{ x: 70, y: 35, label: 'D', value: 0, name: 'drain' }, { x: 70, y: 65, label: 'S', value: 0, name: 'source' }], name: 'mos', color: 'gray', model: 'IRF530' },
      { id: 'motor', type: 'Motor', x: 350, y: 50, width: 60, height: 60, label: 'DC Motor', inputs: [{ x: 0, y: 30, label: '+', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 30, label: '-', value: 0, name: 'p2' }], name: 'motor', color: 'gray' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'sw', endShapeId: 'mos', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'v1', endShapeId: 'motor', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'motor', endShapeId: 'mos', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Control Blocks Demo': {
    fileName: 'Control Blocks',
    shapes: [
      { id: 's1', type: 'AC_Voltage_Source', x: 50, y: 50, width: 80, height: 60, label: 'AC In', inputs: [], outputs: [{ x: 80, y: 30, label: '+', value: 0, name: 'pos' }], name: 'ac_in', color: 'gray', amplitude: 5, frequency: 1 },
      { id: 'lb1', type: 'LB1', x: 200, y: 50, width: 100, height: 60, label: 'Gain Block', inputs: [{ x: 0, y: 30, label: 'IN', value: 0, name: 'in' }], outputs: [{ x: 100, y: 30, label: 'OUT', value: 0, name: 'out' }], name: 'lb1', color: 'gray', gain: 2 },
      { id: 'sum', type: 'SUM2', x: 350, y: 80, width: 60, height: 60, label: 'SUM', inputs: [{ x: 0, y: 30, label: 'A', value: 0, name: 'in1' }, { x: 30, y: 60, label: 'B', value: 0, name: 'in2' }], outputs: [{ x: 60, y: 30, label: 'Y', value: 0, name: 'out' }], name: 'sum', color: 'gray' },
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 150, width: 80, height: 60, label: 'DC Offset', inputs: [], outputs: [{ x: 80, y: 30, label: '+', value: 0, name: 'pos' }], name: 'dc_offset', color: 'gray', voltage: 2 },
      { id: 'scope', type: 'Oscilloscope', x: 500, y: 50, width: 250, height: 180, label: 'Scope', inputs: [{ x: 0, y: 40, label: 'CH1', value: 0, name: 'ch1' }, { x: 0, y: 80, label: 'CH2', value: 0, name: 'ch2' }], outputs: [], name: 'scope', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 600, height: 50, label: 'Control Blocks: Demonstrating LB1 (Gain) and SUM blocks.\nCH1: AC In * 2, CH2: (AC In * 2) + DC Offset.', inputs: [], outputs: [], name: 'desc', color: '#10b981', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 's1', endShapeId: 'lb1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'lb1', endShapeId: 'sum', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'dc', endShapeId: 'sum', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'lb1', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c5', startShapeId: 'sum', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 1 },
    ]
  },
  '555 Timer Astable': {
    fileName: '555 Timer',
    shapes: [
      { id: 'timer', type: 'IC555', x: 200, y: 50, width: 120, height: 160, label: '555 Timer', inputs: [
        { x: 0, y: 30, label: 'RES', value: 5, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 5, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 50, y: 150, width: 80, height: 40, label: 'Output', inputs: [{ x: 40, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'red' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [{ x: 0, y: 40, label: 'CH1', value: 0, name: 'ch1' }], outputs: [], name: 'scope', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 250, width: 600, height: 50, label: '555 Timer Astable: Simplified simulation showing a square wave output.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'timer', endShapeId: 'scope', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  'Pocket Pager Circuit': {
    fileName: 'Pocket Pager Circuit',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 20, width: 40, height: 40, label: 'VCC', inputs: [], outputs: [{ x: 20, y: 40, label: '+', value: 9, name: 'out' }], name: 'vcc', color: 'gray' },
      { id: 'gnd', type: 'GND', x: 50, y: 550, width: 40, height: 40, label: 'GND', inputs: [{ x: 20, y: 0, label: '0V', value: 0, name: 'in' }], outputs: [], name: 'gnd', color: 'gray' },
      
      // 555 Timer Section
      { id: 'timer', type: 'IC555', x: 150, y: 150, width: 120, height: 160, label: 'OCS/TIMER', inputs: [
        { x: 0, y: 30, label: 'RES', value: 0, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 0, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      
      { id: 'r1', type: 'Resistor', x: 300, y: 50, width: 60, height: 30, label: 'R1 10K', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r1', color: 'gray', resistance: 10000 },
      { id: 'r2', type: 'Resistor', x: 300, y: 100, width: 60, height: 30, label: 'R2 53.6K', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r2', color: 'gray', resistance: 53600 },
      { id: 'r3', type: 'Potentiometer', x: 300, y: 150, width: 60, height: 30, label: 'R3 20K', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r3', color: 'gray', resistance: 20000 },
      
      { id: 'c1', type: 'Capacitor', x: 150, y: 80, width: 60, height: 30, label: 'C1 10uF', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'c1', color: 'gray', capacitance: 0.00001 },
      { id: 'c2', type: 'Capacitor', x: 100, y: 350, width: 60, height: 30, label: 'C2 200uF', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'c2', color: 'gray', capacitance: 0.0002 },
      { id: 'c3', type: 'Capacitor', x: 300, y: 250, width: 60, height: 30, label: 'C3 .22uF', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'c3', color: 'gray', capacitance: 0.00000022 },
      
      { id: 'l3', type: 'Inductor', x: 150, y: 350, width: 60, height: 30, label: 'L3 50uH', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'l3', color: 'gray', inductance: 0.00005 },
      
      // Transistor Stage
      { id: 'q1', type: 'Transistor_NPN', x: 500, y: 150, width: 60, height: 80, label: 'Q1 MPSH11', inputs: [{ x: 0, y: 40, label: 'B', value: 0, name: 'base' }], outputs: [{ x: 30, y: 0, label: 'C', value: 0, name: 'collector' }, { x: 30, y: 80, label: 'E', value: 0, name: 'emitter' }], name: 'q1', color: 'gray' },
      { id: 'r4', type: 'Resistor', x: 400, y: 150, width: 60, height: 30, label: 'R4 6.2K', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r4', color: 'gray', resistance: 6200 },
      { id: 'r5', type: 'Resistor', x: 400, y: 250, width: 60, height: 30, label: 'R5 3.3K', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r5', color: 'gray', resistance: 3300 },
      { id: 'r6', type: 'Resistor', x: 500, y: 300, width: 60, height: 30, label: 'R6 220', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'r6', color: 'gray', resistance: 220 },
      
      { id: 'xtal', type: 'Crystal', x: 600, y: 200, width: 80, height: 60, label: 'XTAL 149.89MHz', inputs: [{ x: 0, y: 30, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 80, y: 30, label: '2', value: 0, name: 'p2' }], name: 'xtal', color: 'gray' },
      
      // Output Stage
      { id: 't1', type: 'Transformer', x: 750, y: 150, width: 80, height: 80, label: 'T1', inputs: [{ x: 0, y: 20, label: 'P1', value: 0, name: 'p1' }, { x: 0, y: 60, label: 'P2', value: 0, name: 'p2' }], outputs: [{ x: 80, y: 20, label: 'S1', value: 0, name: 's1' }, { x: 80, y: 60, label: 'S2', value: 0, name: 's2' }], name: 't1', color: 'gray' },
      { id: 'l2', type: 'Inductor', x: 850, y: 100, width: 60, height: 30, label: 'L2 0.06uH', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'l2', color: 'gray', inductance: 0.00000006 },
      { id: 'ant', type: 'Antenna', x: 950, y: 50, width: 60, height: 80, label: 'Antenna', inputs: [{ x: 30, y: 80, label: 'IN', value: 0, name: 'in' }], outputs: [], name: 'ant', color: 'gray' },
      
      // Power Section
      { id: 's1', type: 'Switch_SPST', x: 700, y: 450, width: 60, height: 40, label: 'S1', inputs: [{ x: 0, y: 20, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 20, label: '2', value: 0, name: 'p2' }], name: 's1', color: 'gray' },
      { id: 'l4', type: 'Inductor', x: 600, y: 450, width: 60, height: 30, label: 'L4 50uH', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'l4', color: 'gray', inductance: 0.00005 },
      { id: 'l5', type: 'Inductor', x: 600, y: 500, width: 60, height: 30, label: 'L5 50uH', inputs: [{ x: 0, y: 15, label: '1', value: 0, name: 'p1' }], outputs: [{ x: 60, y: 15, label: '2', value: 0, name: 'p2' }], name: 'l5', color: 'gray', inductance: 0.00005 },
      
      { id: 'title', type: 'Text', x: 300, y: 600, width: 400, height: 50, label: 'POCKET PAGER ELECTRICAL CIRCUIT', inputs: [], outputs: [], name: 'title', color: '#ffffff', font: '20px Orbitron' },
    ] as Shape[],
    connectors: [
      // VCC connections
      { id: 'cv1', startShapeId: 'vcc', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 2 }, // VCC to Timer Pin 8
      { id: 'cv2', startShapeId: 'vcc', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 0 }, // VCC to Timer Pin 4 (Reset)
      { id: 'cv3', startShapeId: 'vcc', endShapeId: 'r1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cv4', startShapeId: 'vcc', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 }, // Collector to VCC
      
      // Timer connections
      { id: 'ct1', startShapeId: 'r1', endShapeId: 'r2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'ct2', startShapeId: 'r2', endShapeId: 'r3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'ct3', startShapeId: 'r3', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 1 }, // Pot to Trigger
      { id: 'ct4', startShapeId: 'r3', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 4 }, // Pot to Threshold
      { id: 'ct5', startShapeId: 'r1', endShapeId: 'timer', startOutputIndex: 0, endInputIndex: 3 }, // DIS between R1 and R2
      
      { id: 'ct6', startShapeId: 'timer', endShapeId: 'l3', startOutputIndex: 0, endInputIndex: 0 }, // OUT to L3
      
      // GND connections
      { id: 'cg1', startShapeId: 'timer', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 }, // Timer GND to GND
      { id: 'cg2', startShapeId: 'r5', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cg3', startShapeId: 'r6', endShapeId: 'gnd', startOutputIndex: 0, endInputIndex: 0 },
      
      // Transistor Section
      { id: 'cq1', startShapeId: 'r4', endShapeId: 'q1', startOutputIndex: 0, endInputIndex: 0 }, // R4 to Base
      { id: 'cq2', startShapeId: 'q1', endShapeId: 'r6', startOutputIndex: 1, endInputIndex: 0 }, // Emitter to R6
      { id: 'cq3', startShapeId: 'q1', endShapeId: 'xtal', startOutputIndex: 1, endInputIndex: 0 }, // Emitter to XTAL
      
      // Output Section
      { id: 'co1', startShapeId: 't1', endShapeId: 'l2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'co2', startShapeId: 'l2', endShapeId: 'ant', startOutputIndex: 0, endInputIndex: 0 },
    ]
  },
  '555 Monostable Timer': {
    fileName: '555 Monostable',
    shapes: [
      { id: 'vcc', type: 'VCC', x: 50, y: 50, width: 40, height: 40, label: '5V', inputs: [], outputs: [{ x: 20, y: 40, label: '+', value: 5, name: 'out' }], name: 'vcc', color: 'gray' },
      { id: 'timer', type: 'IC555', x: 200, y: 100, width: 120, height: 160, label: '555 Timer', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 0, label: '', value: 0, name: '' })), outputs: [{ x: 0, y: 0, label: '', value: 0, name: '' }], name: 'timer', color: 'gray' },
      { id: 'btn', type: 'PushButton', x: 50, y: 150, width: 60, height: 40, label: 'Trigger', inputs: [], outputs: [{ x: 60, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'btn', color: 'gray' },
      { id: 'led', type: 'LED', x: 400, y: 150, width: 40, height: 40, label: 'LED', inputs: [{ x: 0, y: 20, label: 'A', value: 0, name: 'anode' }], outputs: [], name: 'led', color: 'red' },
    ] as Shape[],
    connectors: []
  },
  '555 PWM Controller': {
    fileName: '555 PWM',
    shapes: [
      { id: 'timer', type: 'IC555', x: 200, y: 100, width: 120, height: 160, label: '555 PWM', inputs: [], outputs: [], name: 'timer', color: 'gray' },
      { id: 'pot', type: 'Potentiometer', x: 50, y: 150, width: 60, height: 30, label: 'Duty', inputs: [], outputs: [], name: 'pot', color: 'gray' },
      { id: 'motor', type: 'Motor', x: 400, y: 150, width: 60, height: 60, label: 'Motor', inputs: [], outputs: [], name: 'motor', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '555 Frequency Divider': {
    fileName: '555 Divider',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Input', inputs: [], outputs: [], name: 'clk', color: 'gray' },
      { id: 'timer', type: 'IC555', x: 200, y: 100, width: 120, height: 160, label: '555 Divider', inputs: [], outputs: [], name: 'timer', color: 'gray' },
      { id: 'led', type: 'LED', x: 400, y: 150, width: 40, height: 40, label: 'Output', inputs: [], outputs: [], name: 'led', color: 'green' },
    ] as Shape[],
    connectors: []
  },
  '741 Inverting Amp': {
    fileName: '741 Inverting',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Input', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'op', type: 'LM741', x: 200, y: 100, width: 100, height: 80, label: 'LM741', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '741 Non-Inverting Amp': {
    fileName: '741 Non-Inverting',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Input', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'op', type: 'LM741', x: 200, y: 100, width: 100, height: 80, label: 'LM741', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '741 Integrator': {
    fileName: '741 Integrator',
    shapes: [
      { id: 'sq', type: 'Step_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Square', inputs: [], outputs: [], name: 'sq', color: 'gray' },
      { id: 'op', type: 'LM741', x: 200, y: 100, width: 100, height: 80, label: 'LM741', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '358 Dual Stage Amp': {
    fileName: '358 Dual Amp',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Input', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'op', type: 'LM358', x: 200, y: 100, width: 120, height: 80, label: 'LM358', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '358 Active Filter': {
    fileName: '358 Filter',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Input', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'op', type: 'LM358', x: 200, y: 100, width: 120, height: 80, label: 'LM358', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '358 Buffer/Follower': {
    fileName: '358 Buffer',
    shapes: [
      { id: 'pot', type: 'Potentiometer', x: 50, y: 100, width: 60, height: 30, label: 'Ref', inputs: [], outputs: [], name: 'pot', color: 'gray' },
      { id: 'op', type: 'LM358', x: 200, y: 100, width: 120, height: 80, label: 'LM358', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'v', type: 'Voltmeter', x: 400, y: 100, width: 60, height: 40, label: 'Vout', inputs: [], outputs: [], name: 'v', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '324 Quad Signal Mixer': {
    fileName: '324 Mixer',
    shapes: [
      { id: 'ac1', type: 'AC_Voltage_Source', x: 50, y: 50, width: 60, height: 60, label: 'In 1', inputs: [], outputs: [], name: 'ac1', color: 'gray' },
      { id: 'ac2', type: 'AC_Voltage_Source', x: 50, y: 150, width: 60, height: 60, label: 'In 2', inputs: [], outputs: [], name: 'ac2', color: 'gray' },
      { id: 'op', type: 'LM324', x: 200, y: 50, width: 120, height: 180, label: 'LM324', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '324 Window Comparator': {
    fileName: '324 Window Comp',
    shapes: [
      { id: 'pot', type: 'Potentiometer', x: 50, y: 100, width: 60, height: 30, label: 'Input', inputs: [], outputs: [], name: 'pot', color: 'gray' },
      { id: 'op', type: 'LM324', x: 200, y: 50, width: 120, height: 180, label: 'LM324', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'led', type: 'LED', x: 400, y: 100, width: 40, height: 40, label: 'In Range', inputs: [], outputs: [], name: 'led', color: 'green' },
    ] as Shape[],
    connectors: []
  },
  '324 Oscillator': {
    fileName: '324 Oscillator',
    shapes: [
      { id: 'op', type: 'LM324', x: 200, y: 50, width: 120, height: 180, label: 'LM324', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '311 Zero Crossing Detector': {
    fileName: '311 Zero Cross',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Sine', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'op', type: 'LM311', x: 200, y: 100, width: 120, height: 80, label: 'LM311', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '311 Overvoltage Alarm': {
    fileName: '311 Alarm',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Supply', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'op', type: 'LM311', x: 200, y: 100, width: 120, height: 80, label: 'LM311', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'buzzer', type: 'Buzzer', x: 400, y: 100, width: 60, height: 60, label: 'Alarm', inputs: [], outputs: [], name: 'buzzer', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '311 Light Sensor Switch': {
    fileName: '311 Light Sw',
    shapes: [
      { id: 'ldr', type: 'LDR', x: 50, y: 100, width: 60, height: 40, label: 'LDR', inputs: [], outputs: [], name: 'ldr', color: 'gray' },
      { id: 'op', type: 'LM311', x: 200, y: 100, width: 120, height: 80, label: 'LM311', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'relay', type: 'Relay', x: 400, y: 100, width: 80, height: 80, label: 'Load', inputs: [], outputs: [], name: 'relay', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '386 Audio Amplifier': {
    fileName: '386 Audio Amp',
    shapes: [
      { id: 'mic', type: 'Microphone', x: 50, y: 100, width: 60, height: 40, label: 'Mic', inputs: [], outputs: [], name: 'mic', color: 'gray' },
      { id: 'op', type: 'LM386', x: 200, y: 100, width: 100, height: 50, label: 'LM386', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'spk', type: 'Speaker', x: 400, y: 100, width: 60, height: 60, label: 'Speaker', inputs: [], outputs: [], name: 'spk', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '386 Intercom Circuit': {
    fileName: '386 Intercom',
    shapes: [
      { id: 'sw', type: 'Switch_SPDT', x: 50, y: 100, width: 60, height: 40, label: 'Talk', inputs: [], outputs: [], name: 'sw', color: 'gray' },
      { id: 'op', type: 'LM386', x: 200, y: 100, width: 100, height: 50, label: 'LM386', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'spk', type: 'Speaker', x: 400, y: 100, width: 60, height: 60, label: 'Speaker', inputs: [], outputs: [], name: 'spk', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '386 Signal Tracer': {
    fileName: '386 Tracer',
    shapes: [
      { id: 'probe', type: 'Probe', x: 50, y: 100, width: 60, height: 40, label: 'Probe', inputs: [], outputs: [], name: 'probe', color: 'gray' },
      { id: 'op', type: 'LM386', x: 200, y: 100, width: 100, height: 50, label: 'LM386', inputs: [], outputs: [], name: 'op', color: 'gray' },
      { id: 'spk', type: 'Speaker', x: 400, y: 100, width: 60, height: 60, label: 'Speaker', inputs: [], outputs: [], name: 'spk', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7805 Fixed 5V Supply': {
    fileName: '7805 Supply',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 40, label: '9V', inputs: [], outputs: [], name: 'bat', color: 'gray' },
      { id: 'reg', type: 'LM7805', x: 200, y: 100, width: 100, height: 50, label: '7805', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'v', type: 'Voltmeter', x: 400, y: 100, width: 60, height: 40, label: '5V', inputs: [], outputs: [], name: 'v', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7805 Current Source': {
    fileName: '7805 Current',
    shapes: [
      { id: 'bat', type: 'Battery', x: 50, y: 100, width: 60, height: 40, label: '12V', inputs: [], outputs: [], name: 'bat', color: 'gray' },
      { id: 'reg', type: 'LM7805', x: 200, y: 100, width: 100, height: 50, label: '7805', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'a', type: 'Ammeter', x: 400, y: 100, width: 60, height: 40, label: 'Iout', inputs: [], outputs: [], name: 'a', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7805 Battery Charger': {
    fileName: '7805 Charger',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: '15V', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM7805', x: 200, y: 100, width: 100, height: 50, label: '7805', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'bat', type: 'Battery', x: 400, y: 100, width: 60, height: 40, label: 'NiMH', inputs: [], outputs: [], name: 'bat', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7905 Fixed -5V Supply': {
    fileName: '7905 Supply',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: '-12V', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM7905', x: 200, y: 100, width: 100, height: 50, label: '7905', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'v', type: 'Voltmeter', x: 400, y: 100, width: 60, height: 40, label: '-5V', inputs: [], outputs: [], name: 'v', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7905 Dual Rail Supply': {
    fileName: 'Dual Rail Supply',
    shapes: [
      { id: 'vcc', type: 'LM7805', x: 200, y: 50, width: 100, height: 50, label: '+5V', inputs: [], outputs: [], name: 'vcc', color: 'gray' },
      { id: 'vee', type: 'LM7905', x: 200, y: 150, width: 100, height: 50, label: '-5V', inputs: [], outputs: [], name: 'vee', color: 'gray' },
      { id: 'gnd', type: 'GND', x: 50, y: 100, width: 40, height: 40, label: '0V', inputs: [], outputs: [], name: 'gnd', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '7905 Negative Regulator': {
    fileName: 'Negative Reg',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Neg In', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM7905', x: 200, y: 100, width: 100, height: 50, label: '7905', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '317 Variable Supply': {
    fileName: '317 Variable',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: '24V', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM317', x: 200, y: 100, width: 100, height: 70, label: 'LM317', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'pot', type: 'Potentiometer', x: 50, y: 200, width: 60, height: 30, label: 'Adj', inputs: [], outputs: [], name: 'pot', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '317 Constant Current': {
    fileName: '317 Current',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Supply', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM317', x: 200, y: 100, width: 100, height: 70, label: 'LM317', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'a', type: 'Ammeter', x: 400, y: 100, width: 60, height: 40, label: 'Iconst', inputs: [], outputs: [], name: 'a', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '317 Soft Start Circuit': {
    fileName: '317 Soft Start',
    shapes: [
      { id: 'dc', type: 'DC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'Supply', inputs: [], outputs: [], name: 'dc', color: 'gray' },
      { id: 'reg', type: 'LM317', x: 200, y: 100, width: 100, height: 70, label: 'LM317', inputs: [], outputs: [], name: 'reg', color: 'gray' },
      { id: 'cap', type: 'Polarized_Capacitor', x: 50, y: 200, width: 60, height: 80, label: 'Soft', inputs: [], outputs: [], name: 'cap', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '4N35 Isolated Switch': {
    fileName: '4N35 Switch',
    shapes: [
      { id: 'btn', type: 'PushButton', x: 50, y: 100, width: 60, height: 40, label: 'Input', inputs: [], outputs: [], name: 'btn', color: 'gray' },
      { id: 'opto', type: 'Opto4N35', x: 200, y: 100, width: 100, height: 50, label: '4N35', inputs: [], outputs: [], name: 'opto', color: 'gray' },
      { id: 'relay', type: 'Relay', x: 400, y: 100, width: 80, height: 80, label: 'Isolated', inputs: [], outputs: [], name: 'relay', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '4N35 Zero Cross Opto': {
    fileName: '4N35 Zero Cross',
    shapes: [
      { id: 'ac', type: 'AC_Voltage_Source', x: 50, y: 100, width: 60, height: 60, label: 'AC Line', inputs: [], outputs: [], name: 'ac', color: 'gray' },
      { id: 'opto', type: 'Opto4N35', x: 200, y: 100, width: 100, height: 50, label: '4N35', inputs: [], outputs: [], name: 'opto', color: 'gray' },
      { id: 'scope', type: 'Oscilloscope', x: 400, y: 50, width: 250, height: 180, label: 'Scope', inputs: [], outputs: [], name: 'scope', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '4N35 Logic Level Shifter': {
    fileName: '4N35 Shifter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: '3.3V', inputs: [], outputs: [], name: 'clk', color: 'gray' },
      { id: 'opto', type: 'Opto4N35', x: 200, y: 100, width: 100, height: 50, label: '4N35', inputs: [], outputs: [], name: 'opto', color: 'gray' },
      { id: 'led', type: 'LED', x: 400, y: 100, width: 40, height: 40, label: '5V Out', inputs: [], outputs: [], name: 'led', color: 'green' },
    ] as Shape[],
    connectors: []
  },
  'Flash Data Storage': {
    fileName: 'Flash Storage',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 100, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [], name: 'mcu', color: 'gray' },
      { id: 'mem', type: 'Flash_Memory', x: 300, y: 150, width: 100, height: 100, label: 'Flash', inputs: [], outputs: [], name: 'mem', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'Flash Program Memory': {
    fileName: 'Flash Program',
    shapes: [
      { id: 'mem', type: 'Flash_Memory', x: 100, y: 100, width: 100, height: 100, label: 'Firmware', inputs: [], outputs: [], name: 'mem', color: 'gray' },
      { id: 'mcu', type: 'ATmega328P', x: 300, y: 50, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [], name: 'mcu', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'Flash Lookup Table': {
    fileName: 'Flash LUT',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 100, width: 60, height: 40, label: 'Address', inputs: [], outputs: [], name: 'sw', color: 'gray' },
      { id: 'mem', type: 'Flash_Memory', x: 200, y: 100, width: 100, height: 100, label: 'LUT', inputs: [], outputs: [], name: 'mem', color: 'gray' },
      { id: 'disp', type: 'Display', x: 400, y: 100, width: 80, height: 40, label: 'Data', inputs: [], outputs: [], name: 'disp', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'SRAM Data Buffer': {
    fileName: 'SRAM Buffer',
    shapes: [
      { id: 'adc', type: 'Arduino_UNO_R3', x: 50, y: 100, width: 140, height: 200, label: 'ADC', inputs: [], outputs: [], name: 'adc', color: 'gray' },
      { id: 'mem', type: 'SRAM', x: 300, y: 150, width: 100, height: 100, label: 'SRAM', inputs: [], outputs: [], name: 'mem', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'SRAM Cache Demo': {
    fileName: 'SRAM Cache',
    shapes: [
      { id: 'mem', type: 'SRAM', x: 100, y: 100, width: 100, height: 100, label: 'Cache', inputs: [], outputs: [], name: 'mem', color: 'gray' },
      { id: 'mcu', type: 'ATmega328P', x: 300, y: 50, width: 140, height: 280, label: 'CPU', inputs: [], outputs: [], name: 'mcu', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'SRAM Working Memory': {
    fileName: 'SRAM Work',
    shapes: [
      { id: 'mcu', type: 'ATmega328P', x: 50, y: 100, width: 140, height: 280, label: 'MCU', inputs: [], outputs: [], name: 'mcu', color: 'gray' },
      { id: 'mem', type: 'SRAM', x: 300, y: 150, width: 100, height: 100, label: 'RAM', inputs: [], outputs: [], name: 'mem', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'EEPROM User Settings': {
    fileName: 'EEPROM Settings',
    shapes: [
      { id: 'pot', type: 'Potentiometer', x: 50, y: 100, width: 60, height: 30, label: 'Vol', inputs: [], outputs: [], name: 'pot', color: 'gray' },
      { id: 'mem', type: 'EEPROM', x: 200, y: 100, width: 100, height: 100, label: 'EEPROM', inputs: [], outputs: [], name: 'mem', color: 'gray' },
      { id: 'btn', type: 'PushButton', x: 50, y: 200, width: 60, height: 40, label: 'Save', inputs: [], outputs: [], name: 'btn', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'EEPROM Calibration Data': {
    fileName: 'EEPROM Calib',
    shapes: [
      { id: 'ldr', type: 'LDR', x: 50, y: 100, width: 60, height: 40, label: 'Sensor', inputs: [], outputs: [], name: 'ldr', color: 'gray' },
      { id: 'mem', type: 'EEPROM', x: 200, y: 100, width: 100, height: 100, label: 'Calib', inputs: [], outputs: [], name: 'mem', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  'EEPROM Event Log': {
    fileName: 'EEPROM Log',
    shapes: [
      { id: 'sw', type: 'ToggleSwitch', x: 50, y: 100, width: 60, height: 40, label: 'Error', inputs: [], outputs: [], name: 'sw', color: 'gray' },
      { id: 'mem', type: 'EEPROM', x: 200, y: 100, width: 100, height: 100, label: 'Log', inputs: [], outputs: [], name: 'mem', color: 'gray' },
    ] as Shape[],
    connectors: []
  },
  '555 & 7490 Counter (0-9)': {
    fileName: '555_7490_Counter',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 120, height: 160, label: 'Clock Source', frequency: 1, inputs: [
        { x: 0, y: 30, label: 'RES', value: 1, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 1, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'counter', type: 'IC7490', x: 250, y: 100, width: 120, height: 180, label: '7490 Counter', inputs: [
        { x: 0, y: 15, label: 'CP0', value: 0, name: 'cp0' },
        { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' },
        { x: 0, y: 65, label: 'MR1', value: 0, name: 'mr1' },
        { x: 0, y: 90, label: 'MR2', value: 0, name: 'mr2' },
        { x: 0, y: 115, label: 'MS1', value: 0, name: 'ms1' },
        { x: 0, y: 140, label: 'MS2', value: 0, name: 'ms2' },
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' },
      ], name: 'counter', color: 'gray' },
      { id: 'disp', type: 'DisplayBCD', x: 450, y: 100, width: 120, height: 200, label: '0-9 Display', inputs: [
        { x: 0, y: 15, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [], name: 'disp', color: 'gray' },
      { id: 'txt', type: 'Text', x: 50, y: 350, width: 500, height: 40, label: '555 & 7490 Decade Counter: The 555 provides a 1Hz clock to the 7490 decade counter.', name: 'txt', color: '#3b82f6', font: '14px Orbitron' }
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'counter', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'counter', endShapeId: 'counter', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '555 & Dual 7490 (0-99)': {
    fileName: '555_7490_0_99',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 120, height: 160, label: 'Clock', frequency: 2, inputs: [
        { x: 0, y: 30, label: 'RES', value: 1, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 1, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'u_units', type: 'IC7490', x: 250, y: 50, width: 120, height: 180, label: 'Units', inputs: [
        { x: 0, y: 15, label: 'CP0', value: 0, name: 'cp0' },
        { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' },
        { x: 0, y: 65, label: 'MR1', value: 0, name: 'mr1' },
        { x: 0, y: 90, label: 'MR2', value: 0, name: 'mr2' },
        { x: 0, y: 115, label: 'MS1', value: 0, name: 'ms1' },
        { x: 0, y: 140, label: 'MS2', value: 0, name: 'ms2' },
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' },
      ], name: 'u_units', color: 'gray' },
      { id: 'u_tens', type: 'IC7490', x: 250, y: 250, width: 120, height: 180, label: 'Tens', inputs: [
        { x: 0, y: 15, label: 'CP0', value: 0, name: 'cp0' },
        { x: 0, y: 40, label: 'CP1', value: 0, name: 'cp1' },
        { x: 0, y: 65, label: 'MR1', value: 0, name: 'mr1' },
        { x: 0, y: 90, label: 'MR2', value: 0, name: 'mr2' },
        { x: 0, y: 115, label: 'MS1', value: 0, name: 'ms1' },
        { x: 0, y: 140, label: 'MS2', value: 0, name: 'ms2' },
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' },
      ], name: 'u_tens', color: 'gray' },
      { id: 'd_units', type: 'DisplayBCD', x: 450, y: 50, width: 120, height: 180, label: 'Units Disp', inputs: [
        { x: 0, y: 15, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [], name: 'd_units', color: 'gray' },
      { id: 'd_tens', type: 'DisplayBCD', x: 450, y: 250, width: 120, height: 180, label: 'Tens Disp', inputs: [
        { x: 0, y: 15, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [], name: 'd_tens', color: 'gray' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'u_units', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'u_units', endShapeId: 'u_units', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 'u_units', endShapeId: 'u_tens', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'u_tens', endShapeId: 'u_tens', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'u_units', endShapeId: 'd_units', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c6', startShapeId: 'u_units', endShapeId: 'd_units', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c7', startShapeId: 'u_units', endShapeId: 'd_units', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c8', startShapeId: 'u_units', endShapeId: 'd_units', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c9', startShapeId: 'u_tens', endShapeId: 'd_tens', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'u_tens', endShapeId: 'd_tens', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'u_tens', endShapeId: 'd_tens', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c12', startShapeId: 'u_tens', endShapeId: 'd_tens', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '555 & 74193 Hex Counter': {
    fileName: '555_74193_Hex',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 120, height: 160, label: 'Clock', frequency: 1, inputs: [
        { x: 0, y: 30, label: 'RES', value: 1, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 1, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'counter', type: 'IC74193', x: 250, y: 100, width: 120, height: 180, label: '74193 Hex', inputs: [
        { x: 0, y: 15, label: 'UP', value: 0, name: 'up' },
        { x: 0, y: 35, label: 'DN', value: 1, name: 'dn' },
        { x: 0, y: 55, label: 'PL', value: 1, name: 'pl' },
        { x: 0, y: 75, label: 'MR', value: 0, name: 'mr' },
        { x: 0, y: 105, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 125, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 145, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 165, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' },
      ], name: 'counter', color: 'gray' },
      { id: 'disp', type: 'DisplayBCD', x: 450, y: 100, width: 120, height: 200, label: 'Hex Display', inputs: [
        { x: 0, y: 15, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 35, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 55, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 75, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [], name: 'disp', color: 'gray' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'counter', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c3', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c4', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c5', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '555 Digital Clock (MM:SS)': {
    fileName: '555_Clock_MMSS',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 120, height: 160, label: '1Hz Clock', frequency: 1, inputs: [
        { x: 0, y: 30, label: 'RES', value: 1, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 1, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 's_u', type: 'IC7490', x: 250, y: 50, width: 100, height: 150, label: 'Sec Units', inputs: Array.from({ length: 6 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 's_u' },
      { id: 's_t', type: 'IC7490', x: 400, y: 50, width: 100, height: 150, label: 'Sec Tens', inputs: Array.from({ length: 6 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 's_t' },
      { id: 'm_u', type: 'IC7490', x: 250, y: 250, width: 100, height: 150, label: 'Min Units', inputs: Array.from({ length: 6 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'm_u' },
      { id: 'm_t', type: 'IC7490', x: 400, y: 250, width: 100, height: 150, label: 'Min Tens', inputs: Array.from({ length: 6 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: Array.from({ length: 4 }, (_, i) => ({ x: 100, y: 15 + i * 20, label: `Q${i}`, value: 0, name: `q${i}` })), name: 'm_t' },
      { id: 'd1', type: 'DisplayBCD', x: 550, y: 50, width: 80, height: 120, label: 'S1', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'd1' },
      { id: 'd2', type: 'DisplayBCD', x: 650, y: 50, width: 80, height: 120, label: 'S10', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'd2' },
      { id: 'd3', type: 'DisplayBCD', x: 550, y: 250, width: 80, height: 120, label: 'M1', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'd3' },
      { id: 'd4', type: 'DisplayBCD', x: 650, y: 250, width: 80, height: 120, label: 'M10', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'd4' },
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 's_u', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c2', startShapeId: 's_u', endShapeId: 's_u', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c3', startShapeId: 's_u', endShapeId: 's_t', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c4', startShapeId: 's_t', endShapeId: 's_t', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c5', startShapeId: 's_t', endShapeId: 's_t', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c6', startShapeId: 's_t', endShapeId: 's_t', startOutputIndex: 2, endInputIndex: 3 },
      { id: 'c7', startShapeId: 's_t', endShapeId: 'm_u', startOutputIndex: 2, endInputIndex: 0 },
      { id: 'c8', startShapeId: 'm_u', endShapeId: 'm_u', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c9', startShapeId: 'm_u', endShapeId: 'm_t', startOutputIndex: 3, endInputIndex: 0 },
      { id: 'c10', startShapeId: 'm_t', endShapeId: 'm_t', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c11', startShapeId: 'm_t', endShapeId: 'm_t', startOutputIndex: 1, endInputIndex: 2 },
      { id: 'c12', startShapeId: 'm_t', endShapeId: 'm_t', startOutputIndex: 2, endInputIndex: 3 },
      { id: 'cd1', startShapeId: 's_u', endShapeId: 'd1', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd2', startShapeId: 's_u', endShapeId: 'd1', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'cd3', startShapeId: 's_u', endShapeId: 'd1', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'cd4', startShapeId: 's_u', endShapeId: 'd1', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'cd5', startShapeId: 's_t', endShapeId: 'd2', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd6', startShapeId: 's_t', endShapeId: 'd2', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'cd7', startShapeId: 's_t', endShapeId: 'd2', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'cd8', startShapeId: 's_t', endShapeId: 'd2', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'cd9', startShapeId: 'm_u', endShapeId: 'd3', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd10', startShapeId: 'm_u', endShapeId: 'd3', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'cd11', startShapeId: 'm_u', endShapeId: 'd3', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'cd12', startShapeId: 'm_u', endShapeId: 'd3', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'cd13', startShapeId: 'm_t', endShapeId: 'd4', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'cd14', startShapeId: 'm_t', endShapeId: 'd4', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'cd15', startShapeId: 'm_t', endShapeId: 'd4', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'cd16', startShapeId: 'm_t', endShapeId: 'd4', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '555 & 74192 Countdown': {
    fileName: '555_74192_Countdown',
    shapes: [
      { id: 'timer', type: 'IC555', x: 50, y: 100, width: 120, height: 160, label: 'Clock', frequency: 1, inputs: [
        { x: 0, y: 30, label: 'RES', value: 1, name: 'reset' },
        { x: 0, y: 60, label: 'TRI', value: 0, name: 'trigger' },
        { x: 120, y: 30, label: 'VCC', value: 1, name: 'vcc' },
        { x: 120, y: 60, label: 'DIS', value: 0, name: 'discharge' },
        { x: 120, y: 90, label: 'THR', value: 0, name: 'threshold' },
        { x: 120, y: 120, label: 'CON', value: 0, name: 'control' },
        { x: 60, y: 160, label: 'GND', value: 0, name: 'gnd' }
      ], outputs: [{ x: 0, y: 120, label: 'OUT', value: 0, name: 'out' }], name: 'timer', color: 'gray' },
      { id: 'counter', type: 'IC74192', x: 250, y: 100, width: 120, height: 180, label: '74192 Down', inputs: [
        { x: 0, y: 15, label: 'UP', value: 1, name: 'up' },
        { x: 0, y: 35, label: 'DN', value: 0, name: 'dn' },
        { x: 0, y: 55, label: 'PL', value: 1, name: 'pl' },
        { x: 0, y: 75, label: 'MR', value: 0, name: 'mr' },
        { x: 0, y: 105, label: 'D0', value: 1, name: 'd0' },
        { x: 0, y: 125, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 145, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 165, label: 'D3', value: 1, name: 'd3' },
      ], outputs: [
        { x: 120, y: 15, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 40, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 65, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 90, label: 'Q3', value: 0, name: 'q3' },
      ], name: 'counter', color: 'gray' },
      { id: 'disp', type: 'DisplayBCD', x: 450, y: 100, width: 120, height: 200, label: 'Countdown', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'sw_load', type: 'ToggleSwitch', x: 50, y: 280, width: 100, height: 50, label: 'Load (9)', inputs: [], outputs: [{ x: 80, y: 25, label: 'Out', value: 1, name: 'out' }], name: 'sw_load', color: 'gray' },
      { id: 'txt', type: 'Text', x: 50, y: 350, width: 500, height: 40, label: 'Countdown Timer: Uses 74192 Down clock. Toggle "Load" to preset to 9.', name: 'txt', color: '#ef4444', font: '14px Orbitron' }
    ] as Shape[],
    connectors: [
      { id: 'c1', startShapeId: 'timer', endShapeId: 'counter', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c2', startShapeId: 'sw_load', endShapeId: 'counter', startOutputIndex: 0, endInputIndex: 2 },
      { id: 'c3', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c4', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c5', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c6', startShapeId: 'counter', endShapeId: 'disp', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '74160 Decade Counter Demo': {
    fileName: '74160 Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'cnt', type: 'IC74160', x: 200, y: 50, width: 120, height: 220, label: '74160 Decade', inputs: [
        { x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' },
        { x: 0, y: 35, label: 'CLR', value: 1, name: 'clr' },
        { x: 0, y: 55, label: 'LD', value: 1, name: 'ld' },
        { x: 0, y: 75, label: 'ENP', value: 1, name: 'enp' },
        { x: 0, y: 95, label: 'ENT', value: 1, name: 'ent' },
        { x: 0, y: 115, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 135, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 155, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 175, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [
        { x: 120, y: 25, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 65, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 105, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 145, label: 'Q3', value: 0, name: 'q3' },
        { x: 120, y: 185, label: 'RCO', value: 0, name: 'rco' },
      ], name: 'cnt', color: 'gray' },
      { id: 'dec', type: 'IC7448', x: 400, y: 50, width: 120, height: 200, label: '7448 Decoder', inputs: [
        { x: 0, y: 20, label: 'A', value: 0, name: 'a' },
        { x: 0, y: 45, label: 'B', value: 0, name: 'b' },
        { x: 0, y: 70, label: 'C', value: 0, name: 'c' },
        { x: 0, y: 95, label: 'D', value: 0, name: 'd' },
        { x: 0, y: 120, label: 'LT', value: 1, name: 'lt' },
        { x: 0, y: 145, label: 'RBI', value: 1, name: 'rbi' },
        { x: 0, y: 170, label: 'BI', value: 1, name: 'bi' },
      ], outputs: [
        { x: 120, y: 20, label: 'a', value: 0, name: 'out_a' },
        { x: 120, y: 45, label: 'b', value: 0, name: 'out_b' },
        { x: 120, y: 70, label: 'c', value: 0, name: 'out_c' },
        { x: 120, y: 95, label: 'd', value: 0, name: 'out_d' },
        { x: 120, y: 120, label: 'e', value: 0, name: 'out_e' },
        { x: 120, y: 145, label: 'f', value: 0, name: 'out_f' },
        { x: 120, y: 170, label: 'g', value: 0, name: 'out_g' },
      ], name: 'dec', color: 'gray' },
      { id: 'disp', type: 'Display', x: 600, y: 50, width: 100, height: 300, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 350, width: 600, height: 80, label: '74160 Decade Counter + 7448 Decoder: \n1. Clock drives the 74160 decade counter.\n2. 74160 outputs (Q0-Q3) drive the 7448 BCD-to-7-Segment decoder.\n3. 7448 outputs drive the 7-segment display.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q0', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q1', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_q2', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_q3', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_seg_${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
    ]
  },
  '74160 & 7448: Decade Counter with Mux Monitoring': {
    fileName: '74160 Mux Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'cnt', type: 'IC74160', x: 200, y: 50, width: 120, height: 220, label: '74160 Decade', inputs: [
        { x: 0, y: 15, label: 'CLK', value: 0, name: 'clk' },
        { x: 0, y: 35, label: 'CLR', value: 1, name: 'clr' },
        { x: 0, y: 55, label: 'LD', value: 1, name: 'ld' },
        { x: 0, y: 75, label: 'ENP', value: 1, name: 'enp' },
        { x: 0, y: 95, label: 'ENT', value: 1, name: 'ent' },
        { x: 0, y: 115, label: 'D0', value: 0, name: 'd0' },
        { x: 0, y: 135, label: 'D1', value: 0, name: 'd1' },
        { x: 0, y: 155, label: 'D2', value: 0, name: 'd2' },
        { x: 0, y: 175, label: 'D3', value: 0, name: 'd3' },
      ], outputs: [
        { x: 120, y: 25, label: 'Q0', value: 0, name: 'q0' },
        { x: 120, y: 65, label: 'Q1', value: 0, name: 'q1' },
        { x: 120, y: 105, label: 'Q2', value: 0, name: 'q2' },
        { x: 120, y: 145, label: 'Q3', value: 0, name: 'q3' },
        { x: 120, y: 185, label: 'RCO', value: 0, name: 'rco' },
      ], name: 'cnt', color: 'gray' },
      { id: 'dec', type: 'IC7448', x: 400, y: 50, width: 120, height: 200, label: '7448 Decoder', inputs: [
        { x: 0, y: 20, label: 'A', value: 0, name: 'a' },
        { x: 0, y: 45, label: 'B', value: 0, name: 'b' },
        { x: 0, y: 70, label: 'C', value: 0, name: 'c' },
        { x: 0, y: 95, label: 'D', value: 0, name: 'd' },
        { x: 0, y: 120, label: 'LT', value: 1, name: 'lt' },
        { x: 0, y: 145, label: 'RBI', value: 1, name: 'rbi' },
        { x: 0, y: 170, label: 'BI', value: 1, name: 'bi' },
      ], outputs: [
        { x: 120, y: 20, label: 'a', value: 0, name: 'out_a' },
        { x: 120, y: 45, label: 'b', value: 0, name: 'out_b' },
        { x: 120, y: 70, label: 'c', value: 0, name: 'out_c' },
        { x: 120, y: 95, label: 'd', value: 0, name: 'out_d' },
        { x: 120, y: 120, label: 'e', value: 0, name: 'out_e' },
        { x: 120, y: 145, label: 'f', value: 0, name: 'out_f' },
        { x: 120, y: 170, label: 'g', value: 0, name: 'out_g' },
      ], name: 'dec', color: 'gray' },
      { id: 'disp', type: 'Display', x: 600, y: 50, width: 100, height: 300, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'mux', type: 'IC74151', x: 200, y: 300, width: 120, height: 260, label: '74151 Mux', inputs: Array.from({ length: 12 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `I${i}`, value: 0, name: `in_${i}` })), outputs: [{ x: 120, y: 25, label: 'Y', value: 0, name: 'y' }, { x: 120, y: 45, label: 'W', value: 1, name: 'w' }], name: 'mux', color: 'gray' },
      { id: 'sw_a', type: 'InputL', x: 50, y: 300, width: 80, height: 40, label: 'Sel A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_a', color: 'gray' },
      { id: 'sw_b', type: 'InputL', x: 50, y: 350, width: 80, height: 40, label: 'Sel B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_b', color: 'gray' },
      { id: 'sw_c', type: 'InputL', x: 50, y: 400, width: 80, height: 40, label: 'Sel C', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_c', color: 'gray' },
      { id: 'led', type: 'OutPutL', x: 400, y: 350, width: 60, height: 40, label: 'Mux Y', inputs: [{ x: 30, y: 20, label: 'In', value: 0, name: 'in' }], outputs: [], name: 'led', color: 'green' },
      { id: 'disp_bcd', type: 'DisplayBCD', x: 600, y: 350, width: 100, height: 180, label: '4-Bit Hex', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'disp_bcd', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 600, width: 650, height: 100, label: 'Decade Counter with Mux Monitoring:\n1. 74160 counts 0-9.\n2. 7448 decodes BCD to 7-segment display.\n3. 74151 selects one of the 4 counter bits (Q0-Q3) to show on the LED.\n4. DisplayBCD shows the current count value.\nUse Sel A, B, C to choose which bit to monitor.', inputs: [], outputs: [], name: 'desc', color: '#f59e0b', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q0', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q1', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_q2', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_q3', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_seg_${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
      { id: 'c_m0', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_m1', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_m2', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_m3', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 3, endInputIndex: 3 },
      { id: 'c_sela', startShapeId: 'sw_a', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 8 },
      { id: 'c_selb', startShapeId: 'sw_b', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 9 },
      { id: 'c_selc', startShapeId: 'sw_c', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'c_led', startShapeId: 'mux', endShapeId: 'led', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_bcd0', startShapeId: 'cnt', endShapeId: 'disp_bcd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_bcd1', startShapeId: 'cnt', endShapeId: 'disp_bcd', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_bcd2', startShapeId: 'cnt', endShapeId: 'disp_bcd', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_bcd3', startShapeId: 'cnt', endShapeId: 'disp_bcd', startOutputIndex: 3, endInputIndex: 3 },
    ]
  },
  '7493 & 7447: Binary Counter with Dual Mux Selection': {
    fileName: '7493 Mux Counter',
    shapes: [
      { id: 'clk', type: 'Clock', x: 50, y: 100, width: 80, height: 40, label: 'Clock', inputs: [], outputs: [{ x: 60, y: 20, label: 'CLK', value: 0, name: 'clk' }], name: 'clk', color: 'gray', frequency: 1 },
      { id: 'cnt', type: 'IC7493', x: 200, y: 50, width: 120, height: 120, label: '7493 Binary', inputs: [
        { x: 0, y: 15, label: 'CKA', value: 0, name: 'cka' },
        { x: 0, y: 35, label: 'CKB', value: 0, name: 'ckb' },
        { x: 0, y: 55, label: 'R0(1)', value: 0, name: 'r01' },
        { x: 0, y: 75, label: 'R0(2)', value: 0, name: 'r02' },
      ], outputs: [
        { x: 120, y: 25, label: 'QA', value: 0, name: 'qa' },
        { x: 120, y: 45, label: 'QB', value: 0, name: 'qb' },
        { x: 120, y: 65, label: 'QC', value: 0, name: 'qc' },
        { x: 120, y: 85, label: 'QD', value: 0, name: 'qd' },
      ], name: 'cnt', color: 'gray' },
      { id: 'dec', type: 'IC7447', x: 400, y: 50, width: 120, height: 200, label: '7447 Decoder', inputs: [
        { x: 0, y: 15, label: 'A', value: 0, name: 'a' },
        { x: 0, y: 40, label: 'B', value: 0, name: 'b' },
        { x: 0, y: 65, label: 'C', value: 0, name: 'c' },
        { x: 0, y: 90, label: 'D', value: 0, name: 'd' },
      ], outputs: Array.from({ length: 7 }, (_, i) => ({ x: 120, y: 15 + i * 25, label: String.fromCharCode(97 + i), value: 0, name: `out_${i}` })), name: 'dec', color: 'gray' },
      { id: 'disp', type: 'Display', x: 600, y: 50, width: 100, height: 300, label: '7-Seg', inputs: Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 10 + i * 25, label: String.fromCharCode(65 + i), value: 0, name: `seg_${i}` })), outputs: [], name: 'disp', color: 'gray' },
      { id: 'mux', type: 'IC74153', x: 200, y: 300, width: 120, height: 260, label: '74153 Dual Mux', inputs: [...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 20, label: `1D${i}` })), { x: 0, y: 95, label: '1G' }, ...Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 115 + i * 20, label: `2D${i}` })), { x: 0, y: 195, label: '2G' }, { x: 0, y: 215, label: 'A' }, { x: 0, y: 235, label: 'B' }], outputs: [{ x: 120, y: 25, label: '1Y' }, { x: 120, y: 125, label: '2Y' }], name: 'mux', color: 'gray' },
      { id: 'disp_bcd', type: 'DisplayBCD', x: 450, y: 300, width: 100, height: 180, label: '4-Bit Hex', inputs: Array.from({ length: 4 }, (_, i) => ({ x: 0, y: 15 + i * 25, label: `D${i}`, value: 0, name: `d${i}` })), outputs: [], name: 'disp_bcd', color: 'gray' },
      { id: 'sw_a', type: 'InputL', x: 50, y: 300, width: 80, height: 40, label: 'Sel A', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_a', color: 'gray' },
      { id: 'sw_b', type: 'InputL', x: 50, y: 350, width: 80, height: 40, label: 'Sel B', inputs: [], outputs: [{ x: 70, y: 20, label: 'Out', value: 0, name: 'out' }], name: 'sw_b', color: 'gray' },
      { id: 't1', type: 'Text', x: 50, y: 600, width: 650, height: 100, label: 'Binary Counter with Dual Mux Selection:\n1. 7493 counts 0-15 (QA connected to CKB).\n2. 7447 decodes the full 4-bit count for the 7-segment display.\n3. 74153 selects between QA,QB and QC,QD to show on the 4-bit Hex display.\nUse Sel A, B to switch between low and high bits.', inputs: [], outputs: [], name: 'desc', color: '#3b82f6', font: '14px Orbitron' },
    ] as Shape[],
    connectors: [
      { id: 'c_clk', startShapeId: 'clk', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_qa_ckb', startShapeId: 'cnt', endShapeId: 'cnt', startOutputIndex: 0, endInputIndex: 1 },
      { id: 'c_q0', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_q1', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_q2', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 2, endInputIndex: 2 },
      { id: 'c_q3', startShapeId: 'cnt', endShapeId: 'dec', startOutputIndex: 3, endInputIndex: 3 },
      ...Array.from({ length: 7 }, (_, i) => ({ id: `c_seg_${i}`, startShapeId: 'dec', endShapeId: 'disp', startOutputIndex: i, endInputIndex: i })),
      { id: 'c_m1d0', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_m1d1', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 1, endInputIndex: 1 },
      { id: 'c_m2d0', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 2, endInputIndex: 5 },
      { id: 'c_m2d1', startShapeId: 'cnt', endShapeId: 'mux', startOutputIndex: 3, endInputIndex: 6 },
      { id: 'c_sela', startShapeId: 'sw_a', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 10 },
      { id: 'c_selb', startShapeId: 'sw_b', endShapeId: 'mux', startOutputIndex: 0, endInputIndex: 11 },
      { id: 'c_mux1y', startShapeId: 'mux', endShapeId: 'disp_bcd', startOutputIndex: 0, endInputIndex: 0 },
      { id: 'c_mux2y', startShapeId: 'mux', endShapeId: 'disp_bcd', startOutputIndex: 1, endInputIndex: 1 },
    ]
  },
};

export const CIRCUIT_CODES = [
  'Transistor Switch (NPN)',
  'Relay Control Circuit',
  'Voltage Regulator Circuit',
  'Potentiometer Control',
  'NPN Transistor LED Driver',
  'PNP Transistor Switch',
  'Relay Self-Latching',
  'DC Motor with Flyback Diode',
  'Voltage Divider with Potentiometer',
  '7805 Voltage Regulator Demo',
  'Transistor AND Gate (Discrete)',
  'Transistor OR Gate (Discrete)',
  'Battery Charger Indicator',
  'Emergency Light Circuit',
  'Oscilloscope: Sine & Square',
  'Comparator Monitoring',
  '4-Bit Adder Monitor',
  'MOSFET Switch Circuit',
  'Control Blocks Demo',
  '555 Timer Astable',
  '555 & 7490 Counter (0-9)',
  '555 & Dual 7490 (0-99)',
  '555 & 74193 Hex Counter',
  '555 Digital Clock (MM:SS)',
  '555 & 74192 Countdown',
  '74160 Decade Counter Demo',
  '74160 & 7448: Decade Counter with Mux Monitoring',
  '7493 & 7447: Binary Counter with Dual Mux Selection'
];

export const CIRCUIT_EXAMPLES = [
  'Basic AND Gate',
  '74138 Decoder Demo',
  '74151 8-to-1 Mux',
  '4017 LED Chaser',
  '4026 7-Seg Counter',
  'JK Flip-Flop Counter',
  'D Flip-Flop Shift Register',
  'MCU Binary Counter',
  'MCU PWM Motor Control',
  '4-Digit Multiplexed Counter',
  'Buzzer & Motor Alarm',
  'OLED Status Panel',
  'RGB LED PWM Demo',
  'Elevator Control 4-Levels',
  '74161 Binary Counter Demo',
  '74153 Dual 4-to-1 Mux',
  '4001 CMOS NOR Demo',
  '4011 CMOS NAND Demo',
  'MCU OLED Status Display',
  'MCU RGB LED Controller',
  'Advanced Traffic Light',
  'Digital Clock System',
  'Decimal to Hex Decoder',
  'Arduino UNO R3 Blink',
  '7485 Magnitude Comparator',
  '74181 ALU Demo',
  '4013 Dual D Flip-Flop',
  '4066 Quad Bilateral Switch',
  'MCU Serial to Parallel',
  'MCU Temperature Monitor',
  '74LS Series Counter',
  '74LS Digital Clock',
  '555 Astable: LED Blinker',
  '555 Astable: PWM Motor Control',
  '555 Astable: Fast Pulse + Scope',
  '555 Astable: 8-Bit Shift Register',
  '555 SR Latch: Start/Stop Control',
  'Gate-Level SR Flip-Flop',
  'Gate-Level D Latch',
  'Gate-Level D Flip-Flop',
  'Gate-Level JK Flip-Flop',
  'Gate-Level T Flip-Flop',
  '7400 Series IC Tester',
  'MCU 4-Digit Display Controller',
  'MCU Smart Security System',
  'MCU Mood Light Controller',
  'MCU Motor Speed Monitor',
  'MCU Multi-Gate Logic Lab',
  'Hexadecimal Up-Counter',
  'Decade Counter (0-9)',
  'Priority Encoder Lab',
  'ALU Arithmetic Lab',
  'Shift Register Monitor',
  'Logic Lab: AND Family',
  'Logic Lab: OR Family',
  'Logic Lab: Universal Gates',
  'Logic Lab: Exclusive Gates',
  'Logic Lab: Inverters & Buffers',
  '7408: Basic AND Logic',
  '7408: 3-Input AND Gate',
  '7408: Quad AND Tester',
  '7400: Basic NAND Logic',
  '7400: NAND as Inverter',
  '7400: SR Latch (NAND)',
  '7432: Basic OR Logic',
  '7432: 3-Input OR Gate',
  '7432: Quad OR Tester',
  '7402: Basic NOR Logic',
  '7402: NOR SR Latch',
  '7402: NOR as Inverter',
  '7486: Basic XOR Logic',
  '7486: Controlled Inverter',
  '7486: Parity Bit Generator',
  '7404: Basic NOT Logic',
  '7404: Hex NOT Tester',
  '7404: Cascaded NOT (Buffer)',
  'Reloj Digital 74Ls93',
  'Digital Clock',
  '74LS47: BCD to 7-Segment Decoder',
  '74LS93 & 74LS47: Decade Counter (0-9)',
  'BCD to 7-Segment Decoder (Schematic)',
  'Countdown (9-0)',
  'Binary Counter (0-15)',
  'Decade Counter (0-99)',
  'Decade Counter (0-99) Alt',
  '74161: Basic 4-Bit Counter',
  '74161: Modulo-10 Counter',
  '74138: 3-to-8 Decoder Demo',
  '74138: 2-to-4 Decoder',
  '74153: Dual 4-to-1 Mux Demo',
  '74153: XOR Implementation',
  '74HC595: 8-Bit Serial-to-Parallel',
  '74HC595: Running Light',
  '7485: 4-Bit Magnitude Comparator',
  '7485: 8-Bit Magnitude Comparator',
  '74181: 4-Bit ALU Arithmetic',
  '74181: 4-Bit ALU Logic',
  'Control Blocks Demo',
  '555 Timer Astable',
  'Pocket Pager Circuit',
  '555 Monostable Timer',
  '555 PWM Controller',
  '555 Frequency Divider',
  '741 Inverting Amp',
  '741 Non-Inverting Amp',
  '741 Integrator',
  '358 Dual Stage Amp',
  '358 Active Filter',
  '358 Buffer/Follower',
  '324 Quad Signal Mixer',
  '324 Window Comparator',
  '324 Oscillator',
  '311 Zero Crossing Detector',
  '311 Overvoltage Alarm',
  '311 Light Sensor Switch',
  '386 Audio Amplifier',
  '386 Intercom Circuit',
  '386 Signal Tracer',
  '7805 Fixed 5V Supply',
  '7805 Current Source',
  '7805 Battery Charger',
  '7905 Fixed -5V Supply',
  '7905 Dual Rail Supply',
  '7905 Negative Regulator',
  '317 Variable Supply',
  '317 Constant Current',
  '317 Soft Start Circuit',
  '4N35 Isolated Switch',
  '4N35 Zero Cross Opto',
  '4N35 Logic Level Shifter',
  'Flash Data Storage',
  'Flash Program Memory',
  'Flash Lookup Table',
  'SRAM Data Buffer',
  'SRAM Cache Demo',
  'SRAM Working Memory',
  'EEPROM User Settings',
  'EEPROM Calibration Data',
  'EEPROM Event Log',
  '74160 & 7448: Decade Counter with Mux Monitoring',
  '7493 & 7447: Binary Counter with Dual Mux Selection'
];
