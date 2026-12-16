export type SpecimenTint='jade'|'ochre'|'cobalt'|'chalk';
export interface Specimen {id:string;title:string;description?:string;image?:string;alt?:string;tint?:SpecimenTint;}
export interface SpecimenArcChange {readonly id:string;readonly specimen:Readonly<Required<Specimen>>;readonly source:'pointer'|'keyboard'|'button';}
export function normalizeSpecimens(records:unknown):Required<Specimen>[];
export function settleSpecimenIndex(position:number,velocity:number,step:number,count:number,origin:number):number;
export class SpecimenArc extends HTMLElement {
 get specimens():Required<Specimen>[];set specimens(records:Specimen[]);
 selectedId:string|null;
 readonly value:Readonly<Required<Specimen>>|null;
}
declare global {interface HTMLElementTagNameMap {'sm-specimen-arc':SpecimenArc;} interface HTMLElementEventMap {specimenarcchange:CustomEvent<SpecimenArcChange>;} }
