export interface DisplayFitSettings {specimenWidth:number;specimenDepth:number;mountWidth:number;mountDepth:number;clearance:number;turned:boolean;}
export interface DisplayFitAssessment {requiredWidth:number;requiredDepth:number;widthRemaining:number;depthRemaining:number;fits:boolean;}
export function normalizeDisplayFit(settings?:Partial<DisplayFitSettings>):DisplayFitSettings;
export function assessDisplayFit(settings?:Partial<DisplayFitSettings>):DisplayFitAssessment;
export class DisplayFitGauge extends HTMLElement {
 get settings():Readonly<DisplayFitSettings>;set settings(value:Partial<DisplayFitSettings>);
 readonly value:Readonly<DisplayFitSettings>;
 readonly preview:Readonly<DisplayFitSettings>;
 readonly assessment:Readonly<DisplayFitAssessment>;
}
declare global {interface HTMLElementTagNameMap {'sm-display-fit-gauge':DisplayFitGauge;} interface HTMLElementEventMap {displayfitgaugechange:CustomEvent<Readonly<DisplayFitSettings>>;} }
