import{t as g}from"./chunk-D4V-YeCd.js";import{t as j}from"./chunk-SI5Cu8oD.js";import"./chunk-BD2WWXok.js";import{t as ut}from"./chunk-B-eXv37t.js";import{n as j$1,t as L}from"./chunk-C9lUyNh_.js";import{n as o}from"./chunk-BV3sOljA.js";import"./chunk-Datgt8Gk.js";import{c as Tn,g as rn,r as Fn,v as te}from"./chunk-BPdpJMaK.js";import{At as KC,Bn as gl,C as Ct,Cn as _n,Dr as tm,Fn as g$1,Ft as Lg,Gt as Oe,Hn as hf,I as ai,In as g2,Ir as wl,It as ME,Jn as lC,Jt as Pg,K as oi,Kt as Og,Ln as gC,Lt as Mg,Mn as fC,Mt as Kw,Nn as fm,Nt as LI,Ot as Jg,Pn as fo,S as Be$1,St as Fb,Tt as GC,U as kt,V as je,Vn as gr,Vr as yl,Wt as Nw,Xt as Qg,Yn as le,_r as rC,a as Pt,at as $y,cr as om,dn as WC,er as mC,fr as ps,gn as Yg,gt as Di,hn as Xg,ir as ne,jr as uC,k as To,kr as tr,kt as Jw,mn as XC,mt as D2,n as wt,nr as nC,pr as qC,pt as D,qt as Pb,rt as $g,t as Mt,tn as Ss,tt as w,un as VC,ur as pC,vn as ZE,vt as Dm,wr as sn,xn as _g,xt as FI,zn as gf}from"./main-ZMQOQXND.js";import{n as w$1,t as k}from"./chunk-P0gyJhME.js";import{a as _,n as E}from"./chunk-BSN70kXb.js";import{t as L$1}from"./chunk-DhpXqIJ4.js";import{t as i}from"./chunk-DxmumjbN.js";var T=class{source;value;constructor(i,e){this.source=i,this.value=e}};var Je={provide:te,useExisting:Di(()=>U),multi:!0};var Be=new D(`MatRadioGroup`);var Ke=new D(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var U=(()=>{class a{_changeDetector=g$1(Dm);_value=null;_name=g$1(Ct).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new Oe;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new T(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||a)};static ɵdir=Ss({type:a,selectors:[[`mat-radio-group`]],contentQueries:function(t,d,s){if(t&1&&Pg(s,F,5),t&2){let b;gC(b=mC())&&(d._radios=b)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,Fb],required:[2,`required`,`required`,Fb],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Fb]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[om([Je,{provide:Be,useExisting:a}])]})}return a})();var F=(()=>{class a{_elementRef=g$1(_n);_changeDetector=g$1(Dm);_focusMonitor=g$1(kt);_radioDispatcher=g$1(o);_defaultOptions=g$1(Ke,{optional:!0});_ngZone=g$1(ne);_renderer=g$1(fo);_uniqueId=g$1(Ct).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new Oe;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=D2();_injector=g$1(le);constructor(){g$1(w).load(Be$1);let e=g$1(Be,{optional:!0}),t=g$1(new fm(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=Pb(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new T(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let d=this._inputElement?.nativeElement;d&&(d.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,ME(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===d&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===d&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return Nw({type:a,selectors:[[`mat-radio-button`]],viewQuery:function(b,c){if(b&1&&Lg(e,5)(t,7,_n),b&2){let k;gC(k=mC())&&(c._inputElement=k.first),gC(k=mC())&&(c._rippleTrigger=k.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(b,c){b&1&&Og(`focus`,function(){return c._inputElement.nativeElement.focus()}),b&2&&(gl(`id`,c.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),$g(`mat-primary`,c.color===`primary`)(`mat-accent`,c.color===`accent`)(`mat-warn`,c.color===`warn`)(`mat-mdc-radio-checked`,c.checked)(`mat-mdc-radio-disabled`,c.disabled)(`mat-mdc-radio-disabled-interactive`,c.disabledInteractive)(`_mat-animation-noopable`,c._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,Fb],tabIndex:[2,`tabIndex`,`tabIndex`,s=>s==null?0:Pb(s)],checked:[2,`checked`,`checked`,Fb],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,Fb],required:[2,`required`,`required`,Fb],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Fb]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(b,c){b&1&&(fC(),ps(0,`label`,2,0)(2,`span`,3),Mg(3,`span`,4),ps(4,`input`,5,1),Og(`change`,function(We){return c._onInputInteraction(We)}),yl(),ps(6,`span`,6),Mg(7,`span`,7)(8,`span`,8),yl(),ps(9,`span`,9),Mg(10,`span`,10),yl()(),ps(11,`span`,11),pC(12),yl()()),b&2&&(_g(`labelPosition`,c.labelPosition)(`for`,c.inputId),ZE(2),$g(`mdc-radio--disabled`,c.disabled),ZE(2),_g(`id`,c.inputId)(`checked`,c.checked)(`disabled`,c.disabled&&!c.disabledInteractive)(`required`,c.required),gl(`name`,c.name)(`value`,c.value)(`aria-label`,c.ariaLabel)(`aria-labelledby`,c.ariaLabelledby)(`aria-describedby`,c.ariaDescribedby)(`aria-disabled`,c.disabled&&c.disabledInteractive?`true`:null),ZE(5),_g(`matRippleTrigger`,c._rippleTrigger.nativeElement)(`matRippleDisabled`,c._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[To,g],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return a})();var $e=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=gr({type:a});static ɵinj=sn({imports:[je,F,g2]})}return a})();var Qe=a=>[`/admin/jornadas`,a];var Ye=a=>[a];var ea=()=>[];var aa=a=>[`/admin/partidos`,a];var He=(a,i)=>i.num;var ta=(a,i)=>i.clave;var ia=(a,i)=>i.partido.id;var oa=(a,i)=>i.id;function na(a,i){if(a&1&&(ps(0,`p`,2),VC(1),yl()),a&2){let e=lC();ZE(),Yg(e.error())}}function ra(a,i){a&1&&Mg(0,`app-cargando`)}function da(a,i){if(a&1&&(ps(0,`p`,2),VC(1),yl()),a&2){lC();let e=qC(0);ZE(),Yg(e.faseRegular.problema)}}function ca(a,i){if(a&1&&(ps(0,`p`,5),VC(1),yl()),a&2){lC();let e=qC(0);ZE(),wl(` Faltan `,e.faseRegular.faltantes,` enfrentamientos por jugar. `)}}function la(a,i){if(a&1){let e=uC();ps(0,`button`,10),Og(`click`,function(){hf(e);let d=lC(2);return gf(d.generarCuartos())}),ps(1,`mat-icon`),VC(2,`account_tree`),yl(),VC(3,` Generar cuartos de final `),yl()}if(a&2){lC();let e=qC(0);_g(`disabled`,!!e.faseRegular.problema)}}function sa(a,i){if(a&1){let e=uC();ps(0,`button`,11),Og(`click`,function(){hf(e);let d=lC(2);return gf(d.generarCuartos(!0))}),VC(1,`Regenerar cuartos`),yl()}}function ma(a,i){a&1&&(ps(0,`a`,9),VC(1,`Ver jornada de cuartos`),yl()),a&2&&_g(`routerLink`,XC(1,Qe,i.id))}function ua(a,i){if(a&1&&Mg(0,`app-tarjeta-llave`,14),a&2){let e=i.$implicit;_g(`tarjeta`,e)}}function _a(a,i){if(a&1&&Mg(0,`app-tarjeta-llave`,14),a&2){let e=i.$implicit;_g(`tarjeta`,e)}}function ba(a,i){if(a&1&&(ps(0,`p`,5),VC(1),yl()),a&2){let e=lC().$implicit;ZE(),Yg(e.motivo)}}function pa(a,i){if(a&1&&(ps(0,`li`)(1,`a`,17),VC(2),yl()()),a&2){let e=i.$implicit;ZE(),_g(`routerLink`,XC(3,aa,e.id)),ZE(),Qg(``,e.equipoLocal.nombre,` vs `,e.equipoVisitante.nombre)}}function va(a,i){if(a&1&&(ps(0,`p`,5),VC(1,`Falta el resultado de:`),yl(),ps(2,`ul`),nC(3,pa,3,5,`li`,null,oa),yl()),a&2){let e=lC(2).$implicit;ZE(3),rC(e.faltan)}}function ha(a,i){if(a&1){let e=uC();ps(0,`div`,16)(1,`p`),VC(2),yl(),ps(3,`mat-radio-group`,18),FI(),Jg(`ngModelChange`,function(d){let s=hf(e).$implicit,b=lC(5);return GC(b.ganadores[s.partido.id],d)||(b.ganadores[s.partido.id]=d),gf(d)}),ps(4,`mat-radio-button`,19),VC(5),yl(),ps(6,`mat-radio-button`,19),VC(7),yl()()()}if(a&2){let e=i.$implicit,t=lC(5);ZE(2),Qg(`Empate `,e.partido.resultadoLocal,`-`,e.partido.resultadoVisitante,`: ¿quién avanzó?`),ZE(),Xg(`ngModel`,t.ganadores[e.partido.id]),LI(),ZE(),_g(`value`,e.partido.equipoLocal.id),ZE(),Yg(e.partido.equipoLocal.nombre),ZE(),_g(`value`,e.partido.equipoVisitante.id),ZE(),Yg(e.partido.equipoVisitante.nombre)}}function fa(a,i){if(a&1){let e=uC();ps(0,`button`,10),Og(`click`,function(){hf(e);let d=lC(2).$implicit,s=lC(3);return gf(s.generarRonda(d))}),VC(1),yl()}if(a&2){let e=lC(2).$implicit;_g(`disabled`,e.faltan.length>0),ZE(),wl(`Generar `,e.nombre.toLowerCase())}}function ga(a,i){if(a&1){let e=uC();ps(0,`button`,11),Og(`click`,function(){hf(e);let d=lC(3).$implicit,s=lC(3);return gf(s.generarRonda(d))}),VC(1,`Regenerar`),yl()}}function ya(a,i){if(a&1&&(Kw(0,ga,2,0,`button`,8),ps(1,`a`,9),VC(2,`Ver jornada`),yl()),a&2){let e=lC(2).$implicit;Jw(e.jornada.estado===`borrador`&&!e.siguienteExiste?0:-1),ZE(),_g(`routerLink`,XC(2,Qe,e.jornada.id))}}function ka(a,i){if(a&1&&(Kw(0,va,5,0),nC(1,ha,8,7,`div`,16,ia),ps(3,`div`,6),Kw(4,fa,2,2,`button`,7)(5,ya,3,4),yl()),a&2){let e=lC().$implicit;Jw(e.faltan.length?0:-1),ZE(),rC(e.empates),ZE(3),Jw(e.jornada?5:4)}}function Ca(a,i){if(a&1&&(ps(0,`mat-card`,3)(1,`h2`),VC(2),yl(),ps(3,`div`,13),nC(4,_a,1,1,`app-tarjeta-llave`,14,He),yl(),Kw(6,ba,2,1,`p`,5)(7,ka,6,2),yl()),a&2){let e=i.$implicit,t=lC();ZE(2),Yg(e.nombre),ZE(2),rC(e.clave===`semifinales`?t.semis:t.final?XC(2,Ye,t.final):KC(4,ea)),ZE(2),Jw(e.motivo?6:7)}}function xa(a,i){if(a&1&&(ps(0,`p`,15)(1,`mat-icon`),VC(2,`emoji_events`),yl(),VC(3,`Campeón: `),ps(4,`strong`),VC(5),yl()()),a&2){let e=lC();ZE(5),Yg(e.campeon.nombre)}}function Sa(a,i){if(a&1&&(ps(0,`div`,12)(1,`mat-card`,3)(2,`h2`),VC(3,`Cuartos de final`),yl(),ps(4,`div`,13),nC(5,ua,1,1,`app-tarjeta-llave`,14,He),yl()(),nC(7,Ca,8,5,`mat-card`,3,ta),yl(),Kw(9,xa,6,1,`p`,15)),a&2){let e=i;lC();let t=qC(0);ZE(5),rC(e.cuartos),ZE(2),rC(t.rondas),ZE(2),Jw(e.campeon?9:-1)}}function Ia(a,i){if(a&1&&(tm(0),ps(1,`mat-card`,3)(2,`h2`),VC(3,`Fase de grupos`),yl(),ps(4,`p`),VC(5),yl(),Mg(6,`mat-progress-bar`,4),Kw(7,da,2,1,`p`,2)(8,ca,2,1,`p`,5),ps(9,`div`,6),Kw(10,la,4,1,`button`,7)(11,sa,2,0,`button`,8),Kw(12,ma,2,3,`a`,9),yl()(),Kw(13,Sa,10,1)),a&2){let e,t,d=lC(),s=WC(d.estado());ZE(5),Qg(``,s.faseRegular.jugados,` de `,s.faseRegular.esperados,` partidos jugados`),ZE(),_g(`value`,s.faseRegular.esperados?s.faseRegular.jugados/s.faseRegular.esperados*100:0),ZE(),Jw(s.faseRegular.problema?7:s.faseRegular.listo?-1:8),ZE(3),Jw(s.llavesGeneradas?d.llaves()?.jornadaCuartos?.estado===`borrador`?11:-1:10),ZE(2),Jw((e=d.llaves()?.jornadaCuartos)?12:-1,e),ZE(),Jw((t=d.llaves())?13:-1,t)}}var Ue=class a{llavesService=g$1(w$1);confirmacion=g$1(j);notificacion=g$1(ut);estado=tr(null);llaves=tr(null);error=tr(null);ganadores={};ngOnInit(){this.cargar()}cargar(){$y({estado:this.llavesService.obtenerEstado(),llaves:this.llavesService.obtenerLlaves(!0)}).subscribe({next:({estado:i,llaves:e})=>{this.estado.set(i),this.llaves.set(e),this.ganadores={};for(let t of i.rondas)for(let d of t.empates)d.preseleccion&&(this.ganadores[d.partido.id]=d.preseleccion)},error:i$1=>this.error.set(i(i$1))})}ejecutar(i,e){i.subscribe({next:()=>{this.notificacion.exito(e),this.cargar()},error:t=>this.notificacion.error(t)})}generarCuartos(i=!1){let e=this.estado().faseRegular,t=e.listo?`Se arman los cruces 1° vs 4° y 2° vs 3° con la tabla actual.`:`La fase de grupos no ha terminado (${e.jugados} de ${e.esperados} partidos). \xBFGenerar de todos modos con la tabla actual?`;this.confirmacion.confirmar({titulo:i?`Regenerar cuartos`:`Generar cuartos de final`,mensaje:t,textoAceptar:`Generar`}).subscribe(()=>this.ejecutar(this.llavesService.generarCuartos(i),`Cuartos generados en borrador. Revisa la jornada y publícala.`))}generarRonda(i){let e=!!i.jornada,t={};for(let d of i.empates)this.ganadores[d.partido.id]&&(t[d.partido.id]=this.ganadores[d.partido.id]);this.ejecutar(this.llavesService.generarRonda(i.clave,t,e),`${i.nombre} ${e?`regenerada(s)`:`generada(s)`} en borrador.`)}static ɵfac=function(e){return new(e||a)};static ɵcmp=Nw({type:a,selectors:[[`app-admin-llaves`]],decls:10,vars:1,consts:[[1,`pagina`],[1,`encabezado-pagina`],[1,`error-carga`],[`appearance`,`outlined`,1,`tarjeta-admin`],[`mode`,`determinate`,3,`value`],[1,`texto-secundario`],[1,`acciones`],[`matButton`,`filled`,3,`disabled`],[`matButton`,`outlined`],[`matButton`,``,3,`routerLink`],[`matButton`,`filled`,3,`click`,`disabled`],[`matButton`,`outlined`,3,`click`],[1,`rondas`],[1,`ronda-tarjetas`],[3,`tarjeta`],[1,`vacio`],[1,`empate`],[3,`routerLink`],[3,`ngModelChange`,`ngModel`],[3,`value`]],template:function(e,t){e&1&&(ps(0,`div`,0)(1,`header`,1)(2,`div`)(3,`h1`),VC(4,`Llaves de la fase final`),yl(),ps(5,`p`),VC(6,`Clasifican los primeros 4 de cada grupo. Cada ronda se genera en borrador y se publica desde su jornada.`),yl()()(),Kw(7,na,2,1,`p`,2)(8,ra,1,0,`app-cargando`)(9,Ia,14,8),yl()),e&2&&(ZE(7),Jw(t.error()?7:t.estado()?9:8))},dependencies:[Pt,Tn,Fn,rn,E,_,oi,ai,Mt,wt,j$1,L,$e,U,F,L$1,k],styles:[`.rondas[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}.ronda-tarjetas[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px}.empate[_ngcontent-%COMP%]{padding:8px 0}.empate[_ngcontent-%COMP%]   mat-radio-group[_ngcontent-%COMP%]{display:flex;flex-direction:column}ul[_ngcontent-%COMP%]{margin:4px 0 8px;padding-left:20px}`]})};export{Ue as AdminLlaves};