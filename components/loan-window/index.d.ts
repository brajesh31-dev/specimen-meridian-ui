export interface LoanBounds {min:string;max:string;}
export interface LoanRange {start:string;end:string;}
export interface AppliedLoanRange extends LoanRange {days:number;}
export type LoanWindowReason='missing'|'invalid-date'|'reversed'|'out-of-bounds'|'blackout';
export interface LoanWindowPreview extends LoanRange {valid:boolean;reason:LoanWindowReason|null;days:number|null;}
export function civilDay(date:unknown):number|null;
export function normalizeLoanBounds(bounds?:unknown):LoanBounds;
export function normalizeLoanBlackouts(dates:unknown):string[];
export function validateLoanWindow(range:unknown,bounds?:unknown,blackouts?:unknown):LoanWindowPreview;
export class LoanWindow extends HTMLElement {
 get bounds():Readonly<LoanBounds>;set bounds(value:LoanBounds);
 get blackouts():readonly string[];set blackouts(value:readonly string[]);
 get range():Readonly<LoanRange>|null;set range(value:LoanRange|null);
 readonly value:Readonly<AppliedLoanRange>|null;
 readonly preview:Readonly<LoanWindowPreview>;
}
declare global {interface HTMLElementTagNameMap {'sm-loan-window':LoanWindow;} interface HTMLElementEventMap {loanwindowchange:CustomEvent<Readonly<AppliedLoanRange>>;} }
