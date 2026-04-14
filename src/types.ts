export type ShapeType = 
  | 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR' 
  | 'AND3' | 'AND4' | 'AND5' | 'OR3' | 'OR4' | 'OR5' 
  | 'NAND3' | 'NAND4' | 'NOR3' | 'NOR4' | 'XOR3' | 'XOR4' | 'Buffer' | 'ThreeState'
  | 'InputL' | 'OutPutL' | 'Clock' | 'Clock_ms' | 'Clock_Hz_Adj' | 'Clock_ms_Adj' | 'GatedClock' | 'Oscilloscope' | 'Display' | 'Text'
  | 'SR_Flip_Flop' | 'D_Flip_Flop' | 'T_Flip_Flop' | 'JK_Flip_Flop' | 'D_Latch'
  | 'Pin14' | 'IC7408' | 'IC7400' | 'IC7432' | 'IC7402' | 'IC7486' | 'IC7404' | 'IC7445' | 'IC7447' | 'IC7490' | 'IC7493'
  | 'IC74160' | 'IC74161' | 'IC74192' | 'IC74193' | 'IC74138' | 'IC74151' | 'IC74153' | 'IC7400' | 'IC7402' | 'IC7404' | 'IC7408' | 'IC7410' | 'IC7420' | 'IC7430' | 'IC7432' | 'IC7486'
  | 'IC555' | 'IC555_Simple' | 'LM741' | 'LM7805' | 'LM7905' | 'ATmega328P' | 'LM358' | 'LM324' | 'LM311' | 'LM317'
  | 'IC4001' | 'IC4011' | 'IC4071' | 'IC4081' | 'IC4069' | 'IC4013' | 'IC4017' | 'IC4026' | 'IC4049' | 'IC4066'
  | 'LM386' | 'Opto4N35'
  | 'Flash_Memory' | 'SRAM' | 'EEPROM'
  | 'Crystal_Oscillator' | 'Reset_Button' | 'USB_Interface' | 'VoltageRegulator_R3'
  | 'ATmega16U2' | 'Power_Jack' | 'ICSP_Header' | 'Pin_Header_Digital' | 'Pin_Header_Analog' | 'LED_SMD' | 'PCB_Board'
  | 'IC74HC595' | 'Display4Digit' | 'IC7485' | 'IC7448' | 'IC74147' | 'IC74181' | 'DisplayBCD'
  | 'Resistor' | 'Capacitor' | 'Inductor' | 'Diode' | 'Transistor_NPN' | 'Transistor_PNP' | 'Potentiometer' | 'Battery' | 'VCC' | 'GND' | 'Relay' | 'Transformer'
  | 'AC_Voltage_Source' | 'DC_Voltage_Source' | 'Coil' | 'LED' | 'Fuse' | 'Regulator'
  | 'DC_Current_Source' | 'AC_Current_Source' | 'Step_Voltage_Source' | 'Step_Current_Source' | 'PWL_Voltage_Source' | 'PWL_Current_Source'
  | 'Zener_Diode' | 'Schottky_Diode' | 'Photodiode' | 'OpAmp' | 'Node_Label'
  | 'Voltmeter' | 'Ammeter' | 'Probe'
  | 'MUX_2to1' | 'MUX_4to1'
  | 'Half_Adder' | 'Full_Adder' | 'Adder_4bit' | 'Adder_8bit'
  | 'SR_Latch' | 'SR_Latch_Inv'
  | 'Comparator'
  | 'MOSFET_N' | 'MOSFET_P' | 'JFET_N' | 'JFET_P'
  | 'VCCS' | 'VCVS' | 'CCCS' | 'CCVS'
  | 'Switch_SPST' | 'Switch_SPDT' | 'Switch_DPST' | 'Switch_DPDT'
  | 'Relay_SPDT' | 'Relay_DPDT'
  | 'PushButton' | 'HighConstant' | 'LowConstant' | 'ToggleSwitch' | 'PassSwitch'
  | 'Buzzer' | 'Motor' | 'RGB_LED' | 'OLED_Display' | 'Arduino_UNO_R3'
  | 'LB1' | 'SUM1' | 'SUM2' | 'MUL1' | 'Bridge_Rectifier' | 'Darlington_NPN' | 'Darlington_PNP'
  | 'Variable_Capacitor' | 'Crystal' | 'Speaker' | 'Antenna' | 'Lamp' | 'Microphone' | 'LDR'
  | 'SCR' | 'DIAC' | 'TRIAC' | 'PWM_Block' | 'Polarized_Capacitor';

export interface Point {
  x: number;
  y: number;
}

export interface ConnectionPoint extends Point {
  label: string;
  value: string | number;
  name: string;
}

export interface Shape {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  inputs: ConnectionPoint[];
  outputs: ConnectionPoint[];
  name: string;
  color: string;
  font?: string;
  fontSize?: number;
  rotation?: number;
  isRunning?: boolean;
  intervalId?: number | null;
  history?: number[];
  prevInputs?: (number | string)[];
  state?: any;
  isPressed?: boolean;
  frequency?: number; // For Clock
  onColor?: string;   // For OutPutL
  offColor?: string;  // For OutPutL
  scale?: number;
  resistance?: number;
  capacitance?: number;
  inductance?: number;
  voltage?: number;
  current?: number;
  dutyCycle?: number;
  offset?: number;
  phase?: number;
  gain?: number;
  model?: string;
  mode?: 'astable' | 'monostable' | 'bistable';
}

export interface Connector {
  id: string;
  startShapeId: string;
  endShapeId: string;
  startOutputIndex: number;
  endInputIndex: number;
  isSelected?: boolean;
}

export interface CircuitData {
  fileName: string;
  shapes: Shape[];
  connectors: Connector[];
}
