export interface ShelfRecord {id:string;title:string;code?:string;note?:string;}
export interface ShelfPage {page:number;pageSize:number;pageCount:number;total:number;start:number;end:number;records:Required<ShelfRecord>[];}
export interface ShelfPaginationValue extends Readonly<Omit<ShelfPage,'records'>> {readonly records:readonly Readonly<Required<ShelfRecord>>[];}
export interface ShelfPaginationChange extends ShelfPaginationValue {readonly source:'previous'|'next'|'jump';}
export function normalizeShelfRecords(records:unknown):Required<ShelfRecord>[];
export function paginateShelfRecords(records:unknown,page?:number,pageSize?:number):ShelfPage;
export class ShelfPagination extends HTMLElement {
 get records():Required<ShelfRecord>[];set records(value:ShelfRecord[]);
 pageSize:number;page:number;
 readonly value:ShelfPaginationValue;
}
declare global {interface HTMLElementTagNameMap {'sm-shelf-pagination':ShelfPagination;} interface HTMLElementEventMap {shelfpaginationchange:CustomEvent<ShelfPaginationChange>;} }
