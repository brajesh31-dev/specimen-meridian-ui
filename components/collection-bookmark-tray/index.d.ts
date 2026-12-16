export interface BookmarkRecord {id:string;title:string;code?:string;}
export interface BookmarkTrayValue {readonly selectedIds:readonly string[];readonly records:readonly Readonly<Required<BookmarkRecord>>[];readonly capacity:number;}
export interface BookmarkTrayChange extends BookmarkTrayValue {readonly action:'add'|'remove'|'undo';readonly changedId:string;}
export function normalizeBookmarkRecords(records:unknown):Required<BookmarkRecord>[];
export function resolveBookmarkSelection(records:unknown,ids:unknown,capacity?:number):string[];
export function toggleBookmark(records:unknown,ids:unknown,id:string,capacity?:number):string[];
export class CollectionBookmarkTray extends HTMLElement {
 get records():Required<BookmarkRecord>[];set records(value:BookmarkRecord[]);
 capacity:number;
 get selectedIds():readonly string[];set selectedIds(ids:readonly string[]);
 readonly value:BookmarkTrayValue;
}
declare global {interface HTMLElementTagNameMap {'sm-collection-bookmark-tray':CollectionBookmarkTray;} interface HTMLElementEventMap {collectionbookmarkchange:CustomEvent<BookmarkTrayChange>;} }
