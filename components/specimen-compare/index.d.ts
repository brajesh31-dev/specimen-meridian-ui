export type SpecimenForm='cup'|'dish'|'flask';
export interface CompareSpecimen {id:string;title:string;material?:string|null;finish?:string|null;origin?:string|null;heightMm?:number|null;form?:SpecimenForm|null;}
export interface CompareRow {key:'material'|'finish'|'origin'|'heightMm';label:string;left:string|null;right:string|null;status:'same'|'different'|'unknown';}
export interface CompareValue {readonly left:Readonly<Required<CompareSpecimen>>|null;readonly right:Readonly<Required<CompareSpecimen>>|null;readonly rows:readonly Readonly<CompareRow>[];readonly differencesOnly:boolean;}
export interface CompareChange extends CompareValue {readonly action:'left'|'right'|'swap'|'filter';}
export function normalizeCompareSpecimens(records:unknown):Required<CompareSpecimen>[];
export function compareSpecimenCharacteristics(left:unknown,right:unknown):CompareRow[];
export class SpecimenCompare extends HTMLElement {
 get specimens():Required<CompareSpecimen>[];set specimens(records:CompareSpecimen[]);
 leftId:string|null;rightId:string|null;differencesOnly:boolean;readonly value:CompareValue;
}
declare global {interface HTMLElementTagNameMap {'sm-specimen-compare':SpecimenCompare;} interface HTMLElementEventMap {specimencomparechange:CustomEvent<CompareChange>;} }
