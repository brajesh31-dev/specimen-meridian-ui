export type ArchiveDrawerMode='single'|'multiple';
export interface ArchiveDrawer {id:string;label:string;note?:string;code?:string;}
export interface ArchiveDrawerValue {readonly mode:ArchiveDrawerMode;readonly openIds:readonly string[];}
export interface ArchiveDrawerChange extends ArchiveDrawerValue {readonly changedId:string;readonly expanded:boolean;}
export function normalizeArchiveDrawers(drawers:unknown):Required<ArchiveDrawer>[];
export function resolveOpenDrawers(drawers:unknown,ids:unknown,mode?:ArchiveDrawerMode):string[];
export function toggleArchiveDrawer(drawers:unknown,ids:unknown,id:string,mode?:ArchiveDrawerMode):string[];
export class ArchiveDrawerList extends HTMLElement {
 get drawers():Required<ArchiveDrawer>[];set drawers(records:ArchiveDrawer[]);
 mode:ArchiveDrawerMode;
 get openIds():readonly string[];set openIds(ids:readonly string[]);
 readonly value:ArchiveDrawerValue;
}
declare global {interface HTMLElementTagNameMap {'sm-archive-drawer-list':ArchiveDrawerList;} interface HTMLElementEventMap {archivedrawerchange:CustomEvent<ArchiveDrawerChange>;} }
