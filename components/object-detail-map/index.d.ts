export interface ObjectDetail {id:string;label:string;x:number;y:number;note?:string;}
export interface ObjectDetailImage {src:string;alt:string;}
export interface ObjectDetailMapChange {readonly id:string;readonly detail:Readonly<Required<ObjectDetail>>;readonly source:'plate'|'index';}
export function normalizeObjectDetails(records:unknown):Required<ObjectDetail>[];
export function normalizeObjectImage(image:unknown):ObjectDetailImage|null;
export class ObjectDetailMap extends HTMLElement {
 get details():Required<ObjectDetail>[];set details(records:ObjectDetail[]);
 get image():Readonly<ObjectDetailImage>|null;set image(record:ObjectDetailImage|null);
 selectedId:string|null;
 readonly value:Readonly<Required<ObjectDetail>>|null;
}
declare global {interface HTMLElementTagNameMap {'sm-object-detail-map':ObjectDetailMap;} interface HTMLElementEventMap {objectdetailmapchange:CustomEvent<ObjectDetailMapChange>;} }
