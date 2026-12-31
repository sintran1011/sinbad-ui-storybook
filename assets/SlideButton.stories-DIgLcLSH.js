import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,kt as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({AsyncConfirmation:()=>p,ColorsAndStates:()=>f,Default:()=>d,FailedConfirmation:()=>m,__namedExportsOrder:()=>h,default:()=>u}),l,u,d,f,p,m,h,g=e((()=>{n(),i(),l=s(),u={title:`Button/SlideButton`,component:r,tags:[`autodocs`]},d={args:{label:`Slide to confirm`,doneLabel:`Confirmed`,width:300,height:56},render:function(e,t){let{SlideButton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={render:function(e,t){let{SlideButton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`flex max-w-sm flex-col items-start gap-4`,children:[(0,l.jsx)(n,{label:`Slide to confirm`,doneLabel:`Confirmed`,successColor:`#16a34a`,width:280}),(0,l.jsx)(n,{label:`Slide to approve`,handleColor:`#2563eb`,trackColor:`#1e3a8a`,successColor:`#16a34a`,width:280}),(0,l.jsx)(n,{label:`Slide to delete`,handleColor:`#dc2626`,trackColor:`#7f1d1d`,successColor:`#dc2626`,width:280}),(0,l.jsx)(n,{label:`Disabled`,disabled:!0,width:280})]})}},p={...d,args:{...d.args,label:`Slide to save`,doneLabel:`Saved`,onConfirm:()=>new Promise(e=>setTimeout(e,700))}},m={...d,args:{...d.args,label:`Slide to retry`,errorLabel:`Try again`,onConfirm:()=>Promise.reject(Error(`Demo failure`))}},h=[`Default`,`ColorsAndStates`,`AsyncConfirmation`,`FailedConfirmation`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { label: 'Slide to confirm', doneLabel: 'Confirmed', width: 300, height: 56 },
  render: function Demo(args, context) {
    const { SlideButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <SlideButton {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    label: 'Slide to save',
    doneLabel: 'Saved',
    onConfirm: () => new Promise<void>((resolve) => setTimeout(resolve, 700)),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    label: 'Slide to retry',
    errorLabel: 'Try again',
    onConfirm: () => Promise.reject(new Error('Demo failure')),
  },
}`,...m.parameters?.docs?.source}}}}));g();export{p as AsyncConfirmation,f as ColorsAndStates,d as Default,m as FailedConfirmation,h as __namedExportsOrder,u as default,g as n,c as t};