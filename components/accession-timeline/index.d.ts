export type AccessionConfidence='documented'|'estimated'|'unknown';
export interface AccessionEvent {id:string;dateLabel:string;order:number;title:string;note?:string;confidence?:AccessionConfidence;}
export interface AccessionTimelineChange {readonly id:string;readonly event:Readonly<Required<AccessionEvent>>;readonly source:'button'|'keyboard';}
export function normalizeAccessionEvents(records:unknown):Required<AccessionEvent>[];
export function resolveAccessionEvent(records:unknown,id:unknown):Required<AccessionEvent>|null;
export class AccessionTimeline extends HTMLElement {
 get events():Required<AccessionEvent>[];set events(values:AccessionEvent[]);
 selectedId:string|null;
 readonly value:Readonly<Required<AccessionEvent>>|null;
}
declare global {interface HTMLElementTagNameMap {'sm-accession-timeline':AccessionTimeline;} interface HTMLElementEventMap {accessiontimelinechange:CustomEvent<AccessionTimelineChange>;} }
