export interface ExhibitTag {id:string;label:string;}
export interface ExhibitFacet {id:string;label:string;options:ExhibitTag[];}
export interface ExhibitRecord {id:string;title:string;tags:string[];note?:string;}
export interface ExhibitSnapshot {readonly selection:readonly string[];readonly results:readonly Readonly<{id:string;title:string;tags:readonly string[];note:string}>[];}
export function normalizeExhibitFacets(facets:unknown):ExhibitFacet[];
export function normalizeExhibitRecords(records:unknown):Required<ExhibitRecord>[];
export function normalizeExhibitSelection(facets:unknown,selection:unknown):string[];
export function matchExhibitRecords(records:unknown,facets:unknown,selection:unknown):Required<ExhibitRecord>[];
export class ExhibitFilter extends HTMLElement {
 facets:ExhibitFacet[];
 get records():Required<ExhibitRecord>[];set records(records:ExhibitRecord[]);
 get selection():readonly string[];set selection(ids:readonly string[]);
 readonly value:ExhibitSnapshot;
 readonly preview:ExhibitSnapshot;
}
declare global {interface HTMLElementTagNameMap {'sm-exhibit-filter':ExhibitFilter;} interface HTMLElementEventMap {exhibitfilterchange:CustomEvent<ExhibitSnapshot>;} }
