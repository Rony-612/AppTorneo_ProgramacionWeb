import{a as Jt,c as Ri,l as Xt$1,n as Ei,o as Lt,r as Fi,s as Mt,t as Di}from"./chunk-CPEenP98.js";import"./chunk-JFNXQmWk.js";import"./chunk-BV3sOljA.js";import{c as ce,g as vt,i as M,l as ft,s as _t,t as B}from"./chunk-Datgt8Gk.js";import"./chunk-BPdpJMaK.js";import{$t as Sf,A as Tt,Ar as ts,B as hn,Bn as gl,Bt as NC,C as Ct,Cn as _n,Cr as sa,Dr as tm,En as c2,Er as te,Fn as g,Ft as Lg,Gn as ie,Gt as Oe,H as ke,Hn as hf,I as ai,In as g2,Ir as wl,It as ME,Jn as lC,Jt as Pg,K as oi,Kt as Og,Ln as gC,Lt as Mg,Mn as fC,Mr as vC,Mt as Kw,Nr as va,On as eC,P as Z,Pn as fo,Pr as vl,Qt as Rg,Rt as Mt$1,S as Be,St as Fb,U as kt,Un as hr,Ut as Nt$1,V as je,Vn as gr,Vr as yl,Wt as Nw,Yn as le,Zn as lr,_r as rC,_t as Dl,a as Pt,bt as Eg,c as qo,cr as om,d as Lt$1,dn as WC,er as mC,f as Ut$1,fr as ps,g as xt,gn as Yg,h as oe$1,ht as Da,ir as ne,jr as uC,k as To,kn as eS,kr as tr,kt as Jw,l as C$1,m as le$1,mn as XC,mt as D2,n as wt,nr as nC,nt as $I,on as U$1,p as ie$1,pn as X,pr as qC,pt as D,qn as kg,r as m,rt as $g,s as mr,st as B$1,t as Mt$2,tn as Ss,tt as w,u as Dt,un as VC,ur as pC,ut as Cg,v as D$1,vn as ZE,vr as rS,vt as Dm,w as K,wn as aa,wr as sn,wt as G,xn as _g,yn as Zy,zn as gf}from"./main-ZMQOQXND.js";var re=new D(`MAT_MENU_PANEL`);var N=(()=>{class o{_isAnchor;_elementRef=g(_n);_document=g(U$1);_focusMonitor=g(kt);_parentMenu=g(re,{optional:!0});_changeDetectorRef=g(Dm);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new X;_focused=new X;_highlighted=!1;_triggersSubmenu=!1;constructor(){g(w).load(Be),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(a,i){a&1&&(Sf(),ps(0,`svg`,2),Mg(1,`polygon`,3),yl())}return Nw({type:o,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(i,r){i&1&&Og(`click`,function(g){return r._checkDisabled(g)})(`mouseenter`,function(){return r._handleMouseEnter()}),i&2&&(gl(`role`,r.role)(`tabindex`,r._getTabIndex())(`aria-disabled`,r._getAriaDisabled())(`disabled`,r._getDisabled()),$g(`mat-mdc-menu-item-highlighted`,r._highlighted)(`mat-mdc-menu-item-submenu-trigger`,r._triggersSubmenu)(`mat-mdc-menu-item-disabled`,r.disabled)(`mat-mdc-menu-item-disabled-interactive`,r.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,Fb],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Fb],disableRipple:[2,`disableRipple`,`disableRipple`,Fb]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(i,r){i&1&&(fC(e),pC(0),ps(1,`span`,0),pC(2,1),yl(),Mg(3,`div`,1),Kw(4,n,2,0,`svg`,2)),i&2&&(ZE(3),_g(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleTrigger`,r._getHostElement()),ZE(),Jw(r._triggersSubmenu?4:-1))},dependencies:[To],encapsulation:2})})()}return o})();var Yt=new D(`MatMenuContent`);var jt=new D(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var oe=`_mat-menu-enter`;var U=`_mat-menu-exit`;var k=(()=>{class o{_elementRef=g(_n);_changeDetectorRef=g(Dm);_injector=g(le);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=D2();_allItems;_directDescendantItems=new ts;_classList={};_panelAnimationState=`void`;_animationDone=new X;_isAnimating=tr(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=B$1({},this._classList);t&&t.length&&t.split(` `).forEach(a=>{n[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(a=>{n[a]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new Oe;close=this.closed;panelId=g(Ct).getId(`mat-menu-panel-`);constructor(){let e=g(jt);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Tt(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(va(this._directDescendantItems),sa(e=>Zy(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),a=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[a]&&!n[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(va(this._directDescendantItems),sa(t=>Zy(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:ke(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=ME(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=G(B$1({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===U;(t||e===oe)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===oe||e===U)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(U),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?oe:U)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(va(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||o)};static ɵcmp=(function(){let e=[`*`];function t(n,a){if(n&1){let i=uC();vl(0,`div`,0),kg(`click`,function(){hf(i);let l=lC();return gf(l.closed.emit(`click`))})(`animationstart`,function(l){hf(i);let g=lC();return gf(g._onAnimationStart(l.animationName))})(`animationend`,function(l){hf(i);let g=lC();return gf(g._onAnimationDone(l.animationName))})(`animationcancel`,function(l){hf(i);let g=lC();return gf(g._onAnimationDone(l.animationName))}),vl(1,`div`,1),pC(2),Dl()()}if(n&2){let i=lC();NC(i._classList),$g(`mat-menu-panel-animations-disabled`,i._animationsDisabled)(`mat-menu-panel-exit-animation`,i._panelAnimationState===`void`)(`mat-menu-panel-animating`,i._isAnimating()),Rg(`id`,i.panelId),gl(`aria-label`,i.ariaLabel||null)(`aria-labelledby`,i.ariaLabelledby||null)(`aria-describedby`,i.ariaDescribedby||null)}}return Nw({type:o,selectors:[[`mat-menu`]],contentQueries:function(a,i,r){if(a&1&&Pg(r,Yt,5)(r,N,5)(r,N,4),a&2){let l;gC(l=mC())&&(i.lazyContent=l.first),gC(l=mC())&&(i._allItems=l),gC(l=mC())&&(i.items=l)}},viewQuery:function(a,i){if(a&1&&Lg(lr,5),a&2){let r;gC(r=mC())&&(i.templateRef=r.first)}},hostVars:3,hostBindings:function(a,i){a&2&&gl(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,Fb],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:Fb(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[om([{provide:re,useExisting:o}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(a,i){a&1&&(fC(),Cg(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return o})();var Xt=new D(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let o=g(le);return()=>ft(o)}});var C=/* @__PURE__ */ new WeakMap;var Ut=(()=>{class o{_canHaveBackdrop;_element=g(_n);_viewContainerRef=g(hr);_menuItemInstance=g(N,{optional:!0,self:!0});_dir=g(rS,{optional:!0});_focusMonitor=g(kt);_ngZone=g(ne);_injector=g(le);_scrollStrategy=g(Xt);_changeDetectorRef=g(Dm);_animationsDisabled=D2();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=ie.EMPTY;_menuCloseSubscription=ie.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=g(re,{optional:!0});this._parentMaterialMenu=t instanceof k?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&C.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=C.get(t);C.set(t,this),n&&n!==this&&n._closeMenu();let a=this._createOverlay(t),i=a.getConfig(),r=i.positionStrategy;this._setPosition(t,r),this._canHaveBackdrop?i.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:i.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof k&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(Da(t.close)).subscribe(()=>{r.withLockedPosition(!1).reapplyLastPosition(),r.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof k&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(Nt$1(1)).subscribe(()=>{t.detach(),C.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&C.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=vt(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof k&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new B({positionStrategy:_t(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let a=n.connectionPair.overlayX===`start`?`after`:`before`,i=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(a,i)})})}_setPosition(e,t){let[n,a]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[i,r]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[l,g]=[i,r],[W,$]=[n,a],I=0;if(this._triggersSubmenu()){if($=n=e.xPosition===`before`?`start`:`end`,a=W=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let se=this._parentMaterialMenu.items.first;this._parentInnerPadding=se?se._getHostElement().offsetTop:0}I=i===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=i===`top`?`bottom`:`top`,g=r===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:l,overlayX:W,overlayY:i,offsetY:I},{originX:a,originY:l,overlayX:$,overlayY:i,offsetY:I},{originX:n,originY:g,overlayX:W,overlayY:r,offsetY:-I},{originX:a,originY:g,overlayX:$,overlayY:r,offsetY:-I}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:aa(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Mt$1(i=>this._menuOpen&&i!==this._menuItemInstance)):aa();return Zy(e,n,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new M(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return C.get(e)===this}_triggerIsAriaDisabled(){return Fb(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){$I()};static ɵdir=Ss({type:o})}return o})();var Nt=(()=>{class o extends Ut{_cleanupTouchstart;_hoverSubscription=ie.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new Oe;onMenuOpen=this.menuOpened;menuClosed=new Oe;onMenuClose=this.menuClosed;constructor(){super(!0);let e=g(fo);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Z(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){K(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||o)};static ɵdir=Ss({type:o,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&Og(`click`,function(i){return n._handleClick(i)})(`mousedown`,function(i){return n._handleMousedown(i)})(`keydown`,function(i){return n._handleKeydown(i)}),t&2&&gl(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[Eg]})}return o})();var Ot=(()=>{class o{static ɵfac=function(t){return new(t||o)};static ɵmod=gr({type:o});static ɵinj=sn({imports:[je,ce,g2,D$1]})}return o})();var $t=o=>({exact:o});var Qt=(o,p)=>p.ruta;function Kt(o,p){if(o&1&&(ps(0,`h3`,13),VC(1),yl()),o&2){let e=lC().$implicit;ZE(),Yg(e.titulo)}}function Gt(o,p){if(o&1){let e=uC();ps(0,`a`,15),Og(`click`,function(){hf(e),lC(2);let n=vC(3),a=qC(0);return gf(a&&n.close())}),ps(1,`mat-icon`,5),VC(2),yl(),ps(3,`span`,6),VC(4),yl()()}if(o&2){let e=p.$implicit;_g(`routerLink`,e.ruta)(`routerLinkActiveOptions`,XC(4,$t,e.ruta===`/admin`)),ZE(2),Yg(e.icono),ZE(2),Yg(e.etiqueta)}}function qt(o,p){if(o&1&&(Kw(0,Kt,2,1,`h3`,13),nC(1,Gt,5,6,`a`,14,Qt)),o&2){let e=p.$implicit;Jw(e.titulo?0:-1),ZE(),rC(e.opciones)}}function Zt(o,p){if(o&1){let e=uC();ps(0,`button`,16),Og(`click`,function(){hf(e),lC();let n=vC(3);return gf(n.toggle())}),ps(1,`mat-icon`,17),VC(2,`menu`),yl()()}}var Et=class o{breakpointObserver=g(eS);auth=g(m);menu=le$1;isHandset=C$1(this.breakpointObserver.observe(c2.Handset).pipe(te(p=>p.matches)),{initialValue:!1});static ɵfac=function(e){return new(e||o)};static ɵcmp=Nw({type:o,selectors:[[`app-admin-navigation`]],decls:34,vars:7,consts:[[`drawer`,``],[`menuUsuario`,`matMenu`],[1,`sidenav-container`],[`fixedInViewport`,``,1,`sidenav`,3,`mode`,`opened`],[`mat-list-item`,``,`routerLink`,`/`],[`matListItemIcon`,``],[`matListItemTitle`,``],[1,`barra`],[`type`,`button`,`aria-label`,`Abrir menú`,`matIconButton`,``],[1,`espacio`],[`matButton`,``,1,`usuario`,3,`matMenuTriggerFor`],[`mat-menu-item`,``,3,`click`],[1,`contenido`],[`matSubheader`,``],[`mat-list-item`,``,`routerLinkActive`,`activo`,3,`routerLink`,`routerLinkActiveOptions`],[`mat-list-item`,``,`routerLinkActive`,`activo`,3,`click`,`routerLink`,`routerLinkActiveOptions`],[`type`,`button`,`aria-label`,`Abrir menú`,`matIconButton`,``,3,`click`],[`aria-label`,`Side nav toggle icon`]],template:function(e,t){if(e&1&&(tm(0),ps(1,`mat-sidenav-container`,2)(2,`mat-sidenav`,3,0)(4,`mat-toolbar`),VC(5,`Administración`),yl(),ps(6,`mat-nav-list`),nC(7,qt,3,1,null,null,eC),Mg(9,`mat-divider`),ps(10,`a`,4)(11,`mat-icon`,5),VC(12,`public`),yl(),ps(13,`span`,6),VC(14,`Ver sitio público`),yl()()()(),ps(15,`mat-sidenav-content`)(16,`mat-toolbar`,7),Kw(17,Zt,3,0,`button`,8),ps(18,`span`),VC(19,`Torneo DCEA · Panel`),yl(),Mg(20,`span`,9),ps(21,`button`,10)(22,`mat-icon`),VC(23,`account_circle`),yl(),VC(24),yl(),ps(25,`mat-menu`,null,1)(27,`button`,11),Og(`click`,function(){return t.auth.logout()}),ps(28,`mat-icon`),VC(29,`logout`),yl(),ps(30,`span`),VC(31,`Cerrar sesión`),yl()()()(),ps(32,`main`,12),Mg(33,`router-outlet`),yl()()()),e&2){let n=vC(26),a=WC(t.isHandset());ZE(2),_g(`mode`,a?`over`:`side`)(`opened`,a===!1),gl(`role`,a?`dialog`:`navigation`),ZE(5),rC(t.menu),ZE(10),Jw(a?17:-1),ZE(4),_g(`matMenuTriggerFor`,n),ZE(3),wl(` `,t.auth.usuario()?.nombre,` `)}},dependencies:[ie$1,oe$1,oi,ai,hn,Ut$1,Dt,Lt$1,xt,Fi,Ri,Di,Jt,Ei,Xt$1,Mt,Mt$2,wt,Ot,k,N,Nt,Lt,mr,Pt,qo],styles:[`.sidenav-container[_ngcontent-%COMP%]{height:100%}.sidenav[_ngcontent-%COMP%]{width:240px}[matSubheader][_ngcontent-%COMP%]{margin:8px 0 0;font:var(--%NS%mat-sys-label-medium);color:var(--%NS%mat-sys-on-surface-variant)}.sidenav[_ngcontent-%COMP%]   .mat-toolbar[_ngcontent-%COMP%]{background:inherit;font:var(--%NS%mat-sys-title-medium)}.barra[_ngcontent-%COMP%]{position:sticky;top:0;z-index:2;background:var(--%NS%color-marino);color:var(--%NS%mat-sys-on-primary)}.barra[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{color:inherit;--%NS%mat-button-text-label-text-color: var(--%NS%mat-sys-on-primary)}.espacio[_ngcontent-%COMP%]{flex:1}.activo[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-secondary-container)}.contenido[_ngcontent-%COMP%]{min-height:calc(100vh - 64px);padding-bottom:32px;background:var(--%NS%color-fondo)}@media(max-width:600px){.usuario[_ngcontent-%COMP%]{max-width:160px;overflow:hidden}}`]})};export{Et as AdminNavigation};