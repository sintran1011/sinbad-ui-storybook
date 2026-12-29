import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,kt as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f,p;e((()=>{t(),r(),s=o(),c={title:`Button/SlideButton`,component:n,tags:[`autodocs`]},l={args:{label:`Slide to confirm`,doneLabel:`Confirmed`,width:300,height:56},render:function(e,t){let{SlideButton:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={render:function(e,t){let{SlideButton:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(`div`,{className:`flex max-w-sm flex-col items-start gap-4`,children:[(0,s.jsx)(n,{label:`Slide to confirm`,doneLabel:`Confirmed`,successColor:`#16a34a`,width:280}),(0,s.jsx)(n,{label:`Slide to approve`,handleColor:`#2563eb`,trackColor:`#1e3a8a`,successColor:`#16a34a`,width:280}),(0,s.jsx)(n,{label:`Slide to delete`,handleColor:`#dc2626`,trackColor:`#7f1d1d`,successColor:`#dc2626`,width:280}),(0,s.jsx)(n,{label:`Disabled`,disabled:!0,width:280})]})}},d={...l,args:{...l.args,label:`Slide to save`,doneLabel:`Saved`,onConfirm:()=>new Promise(e=>setTimeout(e,700))}},f={...l,args:{...l.args,label:`Slide to retry`,errorLabel:`Try again`,onConfirm:()=>Promise.reject(Error(`Demo failure`))}},p=[`Default`,`ColorsAndStates`,`AsyncConfirmation`,`FailedConfirmation`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { label: 'Slide to confirm', doneLabel: 'Confirmed', width: 300, height: 56 },
  render: function Demo(args, context) {
    const { SlideButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <SlideButton {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { SlideButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex max-w-sm flex-col items-start gap-4">
        <SlideButton
          label="Slide to confirm"
          doneLabel="Confirmed"
          successColor="#16a34a"
          width={280}
        />
        <SlideButton
          label="Slide to approve"
          handleColor="#2563eb"
          trackColor="#1e3a8a"
          successColor="#16a34a"
          width={280}
        />
        <SlideButton
          label="Slide to delete"
          handleColor="#dc2626"
          trackColor="#7f1d1d"
          successColor="#dc2626"
          width={280}
        />
        <SlideButton label="Disabled" disabled width={280} />
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    label: 'Slide to save',
    doneLabel: 'Saved',
    onConfirm: () => new Promise<void>((resolve) => setTimeout(resolve, 700)),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    label: 'Slide to retry',
    errorLabel: 'Try again',
    onConfirm: () => Promise.reject(new Error('Demo failure')),
  },
}`,...f.parameters?.docs?.source}}}}))();export{d as AsyncConfirmation,u as ColorsAndStates,l as Default,f as FailedConfirmation,p as __namedExportsOrder,c as default};