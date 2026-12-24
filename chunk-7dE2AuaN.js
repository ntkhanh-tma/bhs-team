import{a as Tt,i as Rt$1,n as Ge$1,o as ea,r as Re$1,t as G$1}from"./chunk-gDVseIT5.js";import{_ as we,i as Mn,p as qe$1}from"./chunk-D0_M0t4x.js";import{$ as lt,B as ar,G as ft,I as Wr,J as io,M as Ui,N as Ur,Q as lr,R as Ye,S as Nt,W as dn$1,Y as ir,Z as kt,b as N,ct as un$1,d as Ia,dt as vt$1,ht as yr,i as Dt$1,lt as ur,m as J,mt as ym,nt as pe,p as Is,pt as xd,rt as qe$2,s as Fe$1,u as Hi,v as Ln,w as Pn$1,x as Nr,y as Mt,z as _t}from"./chunk-BHMC0KwD.js";import{f as at,g as tn$1,l as Ue$1,n as In,v as xn}from"./chunk-D1nDv484.js";import{$t as ag,A as Bm,At as VD,B as GI,Bn as pg,Bt as Xh,C as $e$1,D as Ah,F,Fn as nr,G as Hi$1,Hn as qh,I as Fe$2,In as oI,Jn as tg,K as Hm,Ln as oe,Mn as mg,N as Cv,Ot as Ur$1,P as Dl,Pt as Wh,Q as Kb,R as Fr,Rn as ow,Tt as Ub,Ut as Yh,V as Gh,W as He$1,Wn as ra,X as Je$1,Zn as ub,Zt as _t$1,_n as gb,ar as wb,at as Mb,b as $D,cr as xd$1,dn as f1,dr as yg,et as LE,fn as fb,ft as Q,gn as g1,hn as g,hr as zh,j as Cb,jn as mb,k as B,lt as Nb,mt as Qr,nn as bl,nr as vd,or as wl,ot as Ml,pn as fe,pt as QD,q as Ic,qn as sv,st as Ms,tn as bb,tt as Lh,un as ey,ur as yd,vt as S,wn as jh,x as $I,xn as hb,yt as Sb}from"./main-EZAQ7HMO.js";var Ee=new S(`MAT_SORT_DEFAULT_OPTIONS`);var $e=(()=>{class n{_defaultOptions;_initializedStream=new nr(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new oe;active;start=`asc`;get direction(){return this._direction}set direction(t){this._direction=t}_direction=``;disableClear;disabled=!1;sortChange=new $e$1;initialized=this._initializedStream;constructor(t){this._defaultOptions=t}register(t){this.sortables.set(t.id,t)}deregister(t){this.sortables.delete(t.id)}sort(t){this.active!=t.id?(this.active=t.id,this.direction=t.start?t.start:this.start):this.direction=this.getNextSortDirection(t),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(t){if(!t)return``;let e=t?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,i=Qe(t.start||this.start,e),o=i.indexOf(this.direction)+1;return o>=i.length&&(o=0),i[o]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(e){return new(e||n)(Qr(Ee,8))};static ɵdir=$D({type:n,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,g1],disabled:[2,`matSortDisabled`,`disabled`,g1]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[sv]})}return n})();function Qe(n,a){let t=[`asc`,`desc`];return n==`desc`&&t.reverse(),a||t.push(``),t}var Pn=(()=>{class n{_sort=g($e,{optional:!0});_columnDef=g(we,{optional:!0});_changeDetectorRef=g(f1);_focusMonitor=g(un$1);_elementRef=g(Ur$1);_ariaDescriber=g(Is,{optional:!0});_renderChanges;_animationsDisabled=lt();_recentlyCleared=_t$1(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(t){this._updateSortActionDescription(t)}_sortActionDescription=`Sort`;disableClear;constructor(){g(J).load(ir);let t=g(Ee,{optional:!0});this._sort,t?.arrowPosition&&(this.arrowPosition=t?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=Bm(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let t=this._isSorted(),e=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(t&&!this._isSorted()?e:null)}}_handleKeydown(t){(t.keyCode===32||t.keyCode===13)&&(t.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(t){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,t)),this._sortActionDescription=t}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`,[[``,`matSortHeaderIcon`,``]]],e=[`*`,`[matSortHeaderIcon]`];function i(r,l){r&1&&(xd$1(),bl(0,`svg`,3),zh(1,`path`,4),wl())}function o(r,l){r&1&&(bl(0,`div`,2),Mb(1,1,null,i,2,0),wl())}return VD({type:n,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(l,d){l&1&&Xh(`click`,function(){return d._toggleOnInteraction()})(`keydown`,function(Ye){return d._handleKeydown(Ye)})(`mouseleave`,function(){return d._recentlyCleared.set(null)}),l&2&&(Wh(`aria-sort`,d._getAriaSortAttribute()),ag(`mat-sort-header-disabled`,d._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,g1],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,g1]},exportAs:[`matSortHeader`],ngContentSelectors:e,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(l,d){l&1&&(Cb(t),bl(0,`div`,0)(1,`div`,1),Mb(2),wl(),ub(3,o,3,0,`div`,2),wl()),l&2&&(ag(`mat-sort-header-sorted`,d._isSorted())(`mat-sort-header-position-before`,d.arrowPosition===`before`)(`mat-sort-header-descending`,d._sort.direction===`desc`)(`mat-sort-header-ascending`,d._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,d._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,d._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,d._animationsDisabled),Wh(`tabindex`,d._isDisabled()?null:0)(`role`,d._isDisabled()?null:`button`),oI(3),fb(d._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return n})();var Bn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Ah({type:n});static ɵinj=ra({imports:[kt]})}return n})();var A=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var Lt=(()=>{class n extends Mt{_elementRef=g(Ur$1);_focusTrapFactory=g(Ia);_config;_interactivityChecker=g(Wr);_ngZone=g(Q);_focusMonitor=g(un$1);_renderer=g(Ic);_changeDetectorRef=g(f1);_injector=g(fe);_platform=g(N);_document=g(Je$1);_portalOutlet;_focusTrapped=new oe;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=g(A,{optional:!0})||new A,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(t){this._ariaLabelledByQueue.push(t),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(t){let e=this._ariaLabelledByQueue.indexOf(t);e>-1&&(this._ariaLabelledByQueue.splice(e,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._contentAttached(),e}attachTemplatePortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._contentAttached(),e}attachDomPortal=t=>{this._portalOutlet.hasAttached();let e=this._portalOutlet.attachDomPortal(t);return this._contentAttached(),e};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(t,e){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let i=()=>{o(),r(),t.removeAttribute(`tabindex`)},o=this._renderer.listen(t,`blur`,i),r=this._renderer.listen(t,`mousedown`,i)})),t.focus(e)}_focusByCssSelector(t,e){let i=this._elementRef.nativeElement.querySelector(t);i&&this._forceFocus(i,e)}_trapFocus(t){this._isDestroyed||LE(()=>{let e=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case`dialog`:this._containsFocus()||e.focus(t);break;case!0:case`first-tabbable`:this._focusTrap?.focusInitialElement(t)||this._focusDialogContainer(t);break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`,t);break;default:this._focusByCssSelector(this._config.autoFocus,t)}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let t=this._config.restoreFocus,e=null;if(typeof t==`string`?e=this._document.querySelector(t):typeof t==`boolean`?e=t?this._elementFocusedBeforeDialogWasOpened:null:t&&(e=t),this._config.restoreFocus&&e&&typeof e.focus==`function`){let i=Ur(),o=this._elementRef.nativeElement;(!i||i===this._document.body||i===o||o.contains(i))&&(this._focusMonitor?(this._focusMonitor.focusVia(e,this._closeInteractionType),this._closeInteractionType=null):e.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(t){this._elementRef.nativeElement.focus?.(t)}_containsFocus(){let t=this._elementRef.nativeElement,e=Ur();return t===e||t.contains(e)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Ur()))}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){function t(e,i){}return VD({type:n,selectors:[[`cdk-dialog-container`]],viewQuery:function(i,o){if(i&1&&tg(Ln,7),i&2){let r;Nb(r=Sb())&&(o._portalOutlet=r.first)}},hostAttrs:[`tabindex`,`-1`,1,`cdk-dialog-container`],hostVars:6,hostBindings:function(i,o){i&2&&Wh(`id`,o._config.id||null)(`role`,o._config.role)(`aria-modal`,o._config.ariaModal)(`aria-labelledby`,o._config.ariaLabel?null:o._ariaLabelledByQueue[0])(`aria-label`,o._config.ariaLabel)(`aria-describedby`,o._config.ariaDescribedBy||null)},features:[Lh],decls:1,vars:0,consts:[[`cdkPortalOutlet`,``]],template:function(i,o){i&1&&jh(0,t,0,0,`ng-template`,0)},dependencies:[Ln],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var O=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new oe;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(a,t){this.overlayRef=a,this.config=t,this.disableClose=t.disableClose,this.backdropClick=a.backdropClick(),this.keydownEvents=a.keydownEvents(),this.outsidePointerEvents=a.outsidePointerEvents(),this.id=t.id,this.keydownEvents.subscribe(e=>{e.keyCode===27&&!this.disableClose&&!Fe$1(e)&&(e.preventDefault(),this.close(void 0,{focusOrigin:`keyboard`}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:`mouse`}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=a.detachments().subscribe(()=>{t.closeOnOverlayDetachments!==!1&&this.close()})}close(a,t){if(this._canClose(a)){let e=this.closed;this.containerInstance._closeInteractionType=t?.focusOrigin||`program`,this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),e.next(a),e.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(a=``,t=``){return this.overlayRef.updateSize({width:a,height:t}),this}addPanelClass(a){return this.overlayRef.addPanelClass(a),this}removePanelClass(a){return this.overlayRef.removePanelClass(a),this}_canClose(a){let t=this.config;return!!this.containerInstance&&(!t.closePredicate||t.closePredicate(a,t,this.componentInstance))}};var Ue=new S(`DialogScrollStrategy`,{providedIn:`root`,factory:()=>{let n=g(fe);return()=>yr(n)}});var Ze=new S(`DialogData`);var Ke=new S(`DefaultDialogConfig`);function Je(n){let a=_t$1(n),t=new $e$1;return{valueSignal:a,get value(){return a()},change:t,ngOnDestroy(){t.complete()}}}var Pt=(()=>{class n{_injector=g(fe);_defaultOptions=g(Ke,{optional:!0});_parentDialog=g(n,{optional:!0,skipSelf:!0});_overlayContainer=g(Nr);_idGenerator=g(ft);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new oe;_afterOpenedAtThisLevel=new oe;_ariaHiddenElements=/* @__PURE__ */ new Map;_scrollStrategy=g(Ue);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=Hm(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ey(void 0)));open(t,e){let i=this._defaultOptions||new A;e=F(F({},i),e),e.id=e.id||this._idGenerator.getId(`cdk-dialog-`),e.id&&this.getDialogById(e.id);let o=this._getOverlayConfig(e),r=pe(this._injector,o),l=new O(r,e),d=this._attachContainer(r,l,e);if(l.containerInstance=d,!this.openDialogs.length){let E=this._overlayContainer.getContainerElement();d._focusTrapped?d._focusTrapped.pipe(Ms(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(E)}):this._hideNonDialogContentFromAssistiveTechnology(E)}return this._attachDialogContent(t,l,d,e),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){Rt(this.openDialogs,t=>t.close())}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){Rt(this._openDialogsAtThisLevel,t=>{t.config.closeOnDestroy===!1&&this._removeOpenDialog(t,!1)}),Rt(this._openDialogsAtThisLevel,t=>t.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(t){let e=new Dt$1({positionStrategy:t.positionStrategy||qe$2().centerHorizontally().centerVertically(),scrollStrategy:t.scrollStrategy||this._scrollStrategy(),panelClass:t.panelClass,hasBackdrop:t.hasBackdrop,direction:t.direction,minWidth:t.minWidth,minHeight:t.minHeight,maxWidth:t.maxWidth,maxHeight:t.maxHeight,width:t.width,height:t.height,disposeOnNavigation:t.closeOnNavigation,disableAnimations:t.disableAnimations});return t.backdropClass&&(e.backdropClass=t.backdropClass),e}_attachContainer(t,e,i){let o=i.injector||i.viewContainerRef?.injector,r=[{provide:A,useValue:i},{provide:O,useValue:e},{provide:Ye,useValue:t}],l;i.container?typeof i.container==`function`?l=i.container:(l=i.container.type,r.push(...i.container.providers(i))):l=Lt;let d=new Nt(l,i.viewContainerRef,fe.create({parent:o||this._injector,providers:r}));return t.attach(d).instance}_attachDialogContent(t,e,i,o){if(t instanceof Fr){let r=this._createInjector(o,e,i,void 0),l={$implicit:o.data,dialogRef:e};o.templateContext&&(l=F(F({},l),typeof o.templateContext==`function`?o.templateContext():o.templateContext)),i.attachTemplatePortal(new _t(t,null,l,r))}else{let r=this._createInjector(o,e,i,this._injector),l=i.attachComponentPortal(new Nt(t,o.viewContainerRef,r,null,o.bindings));e.componentRef=l,e.componentInstance=l.instance}}_createInjector(t,e,i,o){let r=t.injector||t.viewContainerRef?.injector,l=[{provide:Ze,useValue:t.data},{provide:O,useValue:e}];return t.providers&&(typeof t.providers==`function`?l.push(...t.providers(e,t,i)):l.push(...t.providers)),t.direction&&(!r||!r.get(vt$1,null,{optional:!0}))&&l.push({provide:vt$1,useValue:Je(t.direction)}),fe.create({parent:r||o,providers:l})}_removeOpenDialog(t,e){let i=this.openDialogs.indexOf(t);i>-1&&(this.openDialogs.splice(i,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((o,r)=>{o?r.setAttribute(`aria-hidden`,o):r.removeAttribute(`aria-hidden`)}),this._ariaHiddenElements.clear(),e&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(t){let e=t;if(!e.parentElement){let i=dn$1(t)?.host;i&&(e=i)}if(e.parentElement){let i=e.parentElement.children;for(let o=i.length-1;o>-1;o--){let r=i[o];r!==e&&r.nodeName!==`SCRIPT`&&r.nodeName!==`STYLE`&&!r.hasAttribute(`aria-live`)&&!r.hasAttribute(`popover`)&&(this._ariaHiddenElements.set(r,r.getAttribute(`aria-hidden`)),r.setAttribute(`aria-hidden`,`true`))}}}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}static ɵfac=function(e){return new(e||n)};static ɵprov=Fe$2({token:n,factory:n.ɵfac})}return n})();function Rt(n,a){let t=n.length;for(;t--;)a(n[t])}var Fe=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Ah({type:n});static ɵinj=ra({providers:[Pt],imports:[Pn$1,ym,ym]})}return n})();var xt=class{viewContainerRef;injector;id;role=`dialog`;panelClass=``;hasBackdrop=!0;backdropClass=``;disableClose=!1;closePredicate;width=``;height=``;minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus=`first-tabbable`;restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings};var vt=`mdc-dialog--open`;var Ne=`mdc-dialog--opening`;var Re=`mdc-dialog--closing`;var Xe=150;var tn=75;var en=(()=>{class n extends Lt{_animationStateChanged=new $e$1;_animationsEnabled=!lt();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Pe(this._config.enterAnimationDuration)??Xe:0;_exitAnimationDuration=this._animationsEnabled?Pe(this._config.exitAnimationDuration)??tn:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:`opening`,totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Le,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Ne,vt)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(vt),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){if(this._animationStateChanged.emit({state:`closing`,totalTime:this._exitAnimationDuration}),!this._animationsEnabled){this._hostElement.classList.remove(vt),Promise.resolve().then(()=>this._finishDialogClose());return}this._hostElement.style.setProperty(Le,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>{let t=this._hostElement.classList;t.remove(vt),t.add(Re)}),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:`closed`,totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Ne,Re)}_waitForAnimationToComplete(t,e){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(e,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:`opened`,totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let e=super.attachComponentPortal(t);return e.location.nativeElement.classList.add(`mat-mdc-dialog-component-host`),e}static ɵfac=(()=>{let t;return function(i){return(t||(t=Cv(n)))(i||n)}})();static ɵcmp=(function(){function t(e,i){}return VD({type:n,selectors:[[`mat-dialog-container`]],hostAttrs:[`tabindex`,`-1`,1,`mat-mdc-dialog-container`,`mdc-dialog`],hostVars:10,hostBindings:function(i,o){i&2&&(Yh(`id`,o._config.id),Wh(`aria-modal`,o._config.ariaModal)(`role`,o._config.role)(`aria-labelledby`,o._config.ariaLabel?null:o._ariaLabelledByQueue[0])(`aria-label`,o._config.ariaLabel)(`aria-describedby`,o._config.ariaDescribedBy||null),ag(`_mat-animation-noopable`,!o._animationsEnabled)(`mat-mdc-dialog-container-with-actions`,o._actionSectionCount>0))},features:[Lh],decls:3,vars:0,consts:[[1,`mat-mdc-dialog-inner-container`,`mdc-dialog__container`],[1,`mat-mdc-dialog-surface`,`mdc-dialog__surface`],[`cdkPortalOutlet`,``]],template:function(i,o){i&1&&(Hi$1(0,`div`,0)(1,`div`,1),jh(2,t,0,0,`ng-template`,2),Dl()())},dependencies:[Ln],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var Le=`--mat-dialog-transition-duration`;function Pe(n){return n==null?null:typeof n==`number`?n:n.endsWith(`ms`)?io(n.substring(0,n.length-2)):n.endsWith(`s`)?io(n.substring(0,n.length-1))*1e3:n===`0`?0:null}var Dt=(function(n){return n[n.OPEN=0]=`OPEN`,n[n.CLOSING=1]=`CLOSING`,n[n.CLOSED=2]=`CLOSED`,n})(Dt||{});var G=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new nr(1);_beforeClosed=new nr(1);_result;_closeFallbackTimeout;_state=Dt.OPEN;_closeInteractionType;constructor(a,t,e){this._ref=a,this._config=t,this._containerInstance=e,this.disableClose=t.disableClose,this.id=a.id,a.addPanelClass(`mat-mdc-dialog-panel`),e._animationStateChanged.pipe(He$1(i=>i.state===`opened`),Ms(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),e._animationStateChanged.pipe(He$1(i=>i.state===`closed`),Ms(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),a.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),Bm(this.backdropClick(),this.keydownEvents().pipe(He$1(i=>i.keyCode===27&&!this.disableClose&&!Fe$1(i)))).subscribe(i=>{this.disableClose||(i.preventDefault(),nn(this,i.type===`keydown`?`keyboard`:`mouse`))})}close(a){let t=this._config.closePredicate;t&&!t(a,this._config,this.componentInstance)||(this._result=a,this._containerInstance._animationStateChanged.pipe(He$1(e=>e.state===`closing`),Ms(1)).subscribe(e=>{this._beforeClosed.next(a),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),e.totalTime+100)}),this._state=Dt.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(a){let t=this._ref.config.positionStrategy;return a&&(a.left||a.right)?a.left?t.left(a.left):t.right(a.right):t.centerHorizontally(),a&&(a.top||a.bottom)?a.top?t.top(a.top):t.bottom(a.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(a=``,t=``){return this._ref.updateSize(a,t),this}addPanelClass(a){return this._ref.addPanelClass(a),this}removePanelClass(a){return this._ref.removePanelClass(a),this}getState(){return this._state}_finishDialogClose(){this._state=Dt.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function nn(n,a,t){return n._closeInteractionType=a,n.close(t)}var Bt=new S(`MatMdcDialogData`);var an=new S(`mat-mdc-dialog-default-options`);var on=new S(`mat-mdc-dialog-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=g(fe);return()=>yr(n)}});var Be=(()=>{class n{_defaultOptions=g(an,{optional:!0});_scrollStrategy=g(on);_parentDialog=g(n,{optional:!0,skipSelf:!0});_idGenerator=g(ft);_injector=g(fe);_dialog=g(Pt);_animationsDisabled=lt();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new oe;_afterOpenedAtThisLevel=new oe;dialogConfigClass=xt;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Hm(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(ey(void 0)));constructor(){this._dialogRefConstructor=G,this._dialogContainerType=en,this._dialogDataToken=Bt}open(t,e){let i;e=F(F({},this._defaultOptions||new xt),e),e.id=e.id||this._idGenerator.getId(`mat-mdc-dialog-`),e.scrollStrategy=e.scrollStrategy||this._scrollStrategy();let o=this._dialog.open(t,B(F({},e),{positionStrategy:qe$2(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||e.enterAnimationDuration?.toLocaleString()===`0`||e.exitAnimationDuration?.toString()===`0`,container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:e},{provide:A,useValue:e}]},templateContext:()=>({dialogRef:i}),providers:(r,l,d)=>(i=new this._dialogRefConstructor(r,e,d),i.updatePosition(e?.position),[{provide:this._dialogContainerType,useValue:d},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:i},{provide:O,useValue:null}])}));return i.componentRef=o.componentRef,i.componentInstance=o.componentInstance,this.openDialogs.push(i),this.afterOpened.next(i),i.afterClosed().subscribe(()=>{let r=this.openDialogs.indexOf(i);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||this._getAfterAllClosed().next())}),i}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let e=t.length;for(;e--;)t[e].close()}static ɵfac=function(e){return new(e||n)};static ɵprov=Fe$2({token:n,factory:n.ɵfac})}return n})();var je=(()=>{class n{_dialogRef=g(G,{optional:!0});_elementRef=g(Ur$1);_dialog=g(Be);ngOnInit(){this._dialogRef||(this._dialogRef=rn(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static ɵfac=function(e){return new(e||n)};static ɵdir=$D({type:n})}return n})();var He=(()=>{class n extends je{id=g(ft).getId(`mat-mdc-dialog-title-`);_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static ɵfac=(()=>{let t;return function(i){return(t||(t=Cv(n)))(i||n)}})();static ɵdir=$D({type:n,selectors:[[``,`mat-dialog-title`,``],[``,`matDialogTitle`,``]],hostAttrs:[1,`mat-mdc-dialog-title`,`mdc-dialog__title`],hostVars:1,hostBindings:function(e,i){e&2&&Yh(`id`,i.id)},inputs:{id:`id`},exportAs:[`matDialogTitle`],features:[Lh]})}return n})();var Ve=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵdir=$D({type:n,selectors:[[``,`mat-dialog-content`,``],[`mat-dialog-content`],[``,`matDialogContent`,``]],hostAttrs:[1,`mat-mdc-dialog-content`,`mdc-dialog__content`],features:[QD([lr])]})}return n})();var ze=(()=>{class n extends je{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static ɵfac=(()=>{let t;return function(i){return(t||(t=Cv(n)))(i||n)}})();static ɵdir=$D({type:n,selectors:[[``,`mat-dialog-actions`,``],[`mat-dialog-actions`],[``,`matDialogActions`,``]],hostAttrs:[1,`mat-mdc-dialog-actions`,`mdc-dialog__actions`],hostVars:6,hostBindings:function(e,i){e&2&&ag(`mat-mdc-dialog-actions-align-start`,i.align===`start`)(`mat-mdc-dialog-actions-align-center`,i.align===`center`)(`mat-mdc-dialog-actions-align-end`,i.align===`end`)},inputs:{align:`align`},features:[Lh]})}return n})();function rn(n,a){let t=n.nativeElement.parentElement;for(;t&&!t.classList.contains(`mat-mdc-dialog-container`);)t=t.parentElement;return t?a.find(e=>e.id===t.id):null}var Ge=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Ah({type:n});static ɵinj=ra({providers:[Be],imports:[Fe,Pn$1,kt]})}return n})();var jt=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Ah({type:n});static ɵinj=ra({imports:[qe$1,kt]})}return n})();var We=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=Ah({type:n});static ɵinj=ra({imports:[Pn$1,jt,kt,ur,G$1,jt]})}return n})();function dn(n,a){if(n&1&&(Hi$1(0,`span`,10),Kb(1),Dl()),n&2){let t=wb(2).$implicit;oI(),pg(t.hint)}}function cn(n,a){if(n&1){let t=bb();Hi$1(0,`mat-checkbox`,9),$I(),yg(`ngModelChange`,function(i){yd(t);let o=wb().$implicit,r=wb();return ow(r.model[o.key],i)||(r.model[o.key]=i),vd(i)}),Kb(1),ub(2,dn,2,1,`span`,10),Dl()}if(n&2){let t=wb().$implicit,e=wb();mg(`ngModel`,e.model[t.key]),GI(),oI(),Ml(` `,t.label,` `),oI(),fb(t.hint?2:-1)}}function mn(n,a){if(n&1&&(Hi$1(0,`mat-option`,12),Kb(1),Dl()),n&2){let t=a.$implicit;Gh(`value`,t.value),oI(),Ml(` `,t.label,` `)}}function hn(n,a){if(n&1){let t=bb();Hi$1(0,`mat-form-field`,7)(1,`mat-label`),Kb(2),Dl(),Hi$1(3,`mat-select`,11),$I(),yg(`ngModelChange`,function(i){yd(t);let o=wb().$implicit,r=wb();return ow(r.model[o.key],i)||(r.model[o.key]=i),vd(i)}),Hi$1(4,`mat-option`,12),Kb(5,`—`),Dl(),gb(6,mn,2,2,`mat-option`,12,hb),Dl()()}if(n&2){let t=wb().$implicit,e=wb();oI(2),pg(t.label),oI(),mg(`ngModel`,e.model[t.key]),GI(),oI(),Gh(`value`,null),oI(2),mb(t.options)}}function un(n,a){if(n&1){let t=bb();Hi$1(0,`div`,15),qh(1,`img`,17),Hi$1(2,`button`,18),Xh(`click`,function(){yd(t);let i=wb(2).$implicit,o=wb();return vd(o.model[i.key]=null)}),Kb(3,`Remove`),Dl()()}if(n&2){let t=wb(2).$implicit,e=wb();oI(),Gh(`src`,e.model[t.key])}}function gn(n,a){if(n&1){let t=bb();Hi$1(0,`div`,8)(1,`label`,13),Kb(2),Hi$1(3,`input`,14),Xh(`change`,function(i){yd(t);let o=wb().$implicit,r=wb();return vd(r.pickImage(o,i))}),Dl()(),ub(4,un,4,1,`div`,15),Hi$1(5,`p`,16),Kb(6),Dl()()}if(n&2){let t=wb().$implicit,e=wb();oI(2),Ml(``,t.label,` `),oI(2),fb(e.model[t.key]?4:-1),oI(),Ub(e.imageError?`text-holiday`:`text-ink-soft`),Wh(`role`,e.imageError?`alert`:null),oI(),pg(e.imageError||t.hint)}}function pn(n,a){if(n&1&&(Hi$1(0,`mat-hint`),Kb(1),Dl()),n&2){let t=wb(2).$implicit;oI(),pg(t.hint)}}function fn(n,a){if(n&1){let t=bb();Hi$1(0,`mat-form-field`,7)(1,`mat-label`),Kb(2),Dl(),Hi$1(3,`input`,19),$I(),yg(`ngModelChange`,function(i){yd(t);let o=wb().$implicit,r=wb();return ow(r.model[o.key],i)||(r.model[o.key]=i),vd(i)}),Dl(),ub(4,pn,2,1,`mat-hint`),Dl()}if(n&2){let t=wb().$implicit,e=wb();oI(2),pg(t.label),oI(),Gh(`type`,e.inputType(t)),mg(`ngModel`,e.model[t.key]),Gh(`required`,!!t.required),GI(),oI(),fb(t.hint?4:-1)}}function _n(n,a){if(n&1&&(ub(0,cn,3,3,`mat-checkbox`,6),ub(1,hn,8,3,`mat-form-field`,7),ub(2,gn,7,6,`div`,8),ub(3,fn,5,5,`mat-form-field`,7)),n&2){let t=a.$implicit,e=wb();fb(t.kind===`checkbox`?0:-1),oI(),fb(t.kind===`select`?1:-1),oI(),fb(t.kind===`image`?2:-1),oI(),fb(e.isInput(t)?3:-1)}}var qe=class n{constructor(a,t){this.dialogRef=a;this.data=t;this.model=F({},t.value),this.editableFields=t.fields.filter(e=>!e.readonly)}dialogRef;data;model;editableFields;isInput(a){return a.kind===`text`||a.kind===`number`||a.kind===`date`||a.kind===`color`}inputType(a){return a.kind===`number`?`number`:a.kind===`date`?`date`:a.kind===`color`?`color`:`text`}imageError=``;pickImage(a,t){let e=t.target.files?.[0];if(!e||(this.imageError=[`image/png`,`image/jpeg`,`image/webp`].includes(e.type)?e.size>147e3?`That picture is over 145 KB. Choose a smaller one.`:``:`Choose a PNG, JPEG or WebP picture.`,this.imageError))return;let i=new FileReader;i.onload=()=>{this.model[a.key]=i.result,this.cdr.markForCheck()},i.readAsDataURL(e)}cdr=g(f1);save(){this.editableFields.filter(t=>t.required&&!String(this.model[t.key]??``).trim()).map(t=>t.label).length>0||this.dialogRef.close(this.model)}static ɵfac=function(t){return new(t||n)(Qr(G),Qr(Bt))};static ɵcmp=VD({type:n,selectors:[[`app-crud-form-dialog`]],decls:11,vars:1,consts:[[`mat-dialog-title`,``],[1,`pt-2!`],[1,`flex`,`flex-col`,`gap-1`,`min-w-[320px]`],[`align`,`end`],[`mat-button`,``,3,`click`],[`mat-flat-button`,``,`color`,`primary`,3,`click`],[1,`mb-3`,3,`ngModel`],[`appearance`,`outline`],[1,`mb-3`],[1,`mb-3`,3,`ngModelChange`,`ngModel`],[1,`block`,`text-xs`,`text-gray-500`],[3,`ngModelChange`,`ngModel`],[3,`value`],[1,`field-label`],[`type`,`file`,`accept`,`image/png,image/jpeg,image/webp`,1,`block`,`mt-1`,`text-sm`,3,`change`],[1,`mt-3`,`flex`,`items-center`,`gap-3`],[1,`mt-1`,`text-xs`],[`alt`,``,1,`h-10`,`max-w-48`,`object-contain`,`object-left`,3,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[`matInput`,``,3,`ngModelChange`,`type`,`ngModel`,`required`]],template:function(t,e){t&1&&(Hi$1(0,`h2`,0),Kb(1),Dl(),Hi$1(2,`mat-dialog-content`,1)(3,`div`,2),gb(4,_n,4,4,null,null,hb),Dl()(),Hi$1(6,`mat-dialog-actions`,3)(7,`button`,4),Xh(`click`,function(){return e.dialogRef.close()}),Kb(8,`Cancel`),Dl(),Hi$1(9,`button`,5),Xh(`click`,function(){return e.save()}),Kb(10,`Save`),Dl()()),t&2&&(oI(),pg(e.data.title),oI(3),mb(e.editableFields))},dependencies:[xn,Ue$1,In,at,tn$1,Ge,He,ze,Ve,G$1,xd,Hi,Ui,Rt$1,Tt,ea,Re$1,We,Mn,qe$1,Ge$1,ar],encapsulation:2,changeDetection:1})};export{Pn as a,Ge as i,Be as n,qe as o,Bn as r,$e as t};