import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{F as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Compact:()=>p,Default:()=>d,Error:()=>f,Variants:()=>m,__namedExportsOrder:()=>h,default:()=>u}),l,u,d,f,p,m,h,g=e((()=>{r(),i(),l=s(),u={title:`Notification/BaseNotification`,component:n,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`success`,`error`,`warning`,`info`]}}},d={args:{title:`Saved successfully`,description:`Your changes have been saved.`,variant:`success`},render:function(e,t){let{BaseNotification:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={...d,args:{...d.args,title:`Something went wrong`,variant:`error`}},p={...d,args:{...d.args,compact:!0}},m={args:{title:`Notification`},render:function(e,t){let{BaseNotification:n}=t.globals.profile===`coffee`?o:a,r=[`success`,`error`,`warning`,`info`];return(0,l.jsxs)(`div`,{className:`flex max-w-4xl flex-wrap gap-4`,children:[r.map(e=>(0,l.jsx)(n,{variant:e,title:e,description:`Example notification message.`},e)),r.map(e=>(0,l.jsx)(n,{variant:e,compact:!0,title:e,description:`Compact notification`},e+`-compact`))]})}},h=[`Default`,`Error`,`Compact`,`Variants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Saved successfully',
    description: 'Your changes have been saved.',
    variant: 'success',
  },
  render: function Demo(args, context) {
    const { BaseNotification } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <BaseNotification {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, title: 'Something went wrong', variant: 'error' },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, compact: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { title: 'Notification' },
  render: function Demo(_, context) {
    const { BaseNotification } = context.globals.profile === 'coffee' ? Coffee : Trading
    const variants = ['success', 'error', 'warning', 'info'] as const
    return (
      <div className="flex max-w-4xl flex-wrap gap-4">
        {variants.map((variant) => (
          <BaseNotification
            key={variant}
            variant={variant}
            title={variant}
            description="Example notification message."
          />
        ))}
        {variants.map((variant) => (
          <BaseNotification
            key={variant + '-compact'}
            variant={variant}
            compact
            title={variant}
            description="Compact notification"
          />
        ))}
      </div>
    )
  },
}`,...m.parameters?.docs?.source}}}}));g();export{p as Compact,d as Default,f as Error,m as Variants,h as __namedExportsOrder,u as default,g as n,c as t};