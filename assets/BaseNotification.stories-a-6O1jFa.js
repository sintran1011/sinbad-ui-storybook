import{n as e}from"./chunk-zsgVPwQN.js";import{F as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f,p;e((()=>{n(),r(),s=o(),c={title:`Notification/BaseNotification`,component:t,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`success`,`error`,`warning`,`info`]}}},l={args:{title:`Saved successfully`,description:`Your changes have been saved.`,variant:`success`},render:function(e,t){let{BaseNotification:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={...l,args:{...l.args,title:`Something went wrong`,variant:`error`}},d={...l,args:{...l.args,compact:!0}},f={args:{title:`Notification`},render:function(e,t){let{BaseNotification:n}=t.globals.profile===`coffee`?a:i,r=[`success`,`error`,`warning`,`info`];return(0,s.jsxs)(`div`,{className:`flex max-w-4xl flex-wrap gap-4`,children:[r.map(e=>(0,s.jsx)(n,{variant:e,title:e,description:`Example notification message.`},e)),r.map(e=>(0,s.jsx)(n,{variant:e,compact:!0,title:e,description:`Compact notification`},e+`-compact`))]})}},p=[`Default`,`Error`,`Compact`,`Variants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Saved successfully',
    description: 'Your changes have been saved.',
    variant: 'success',
  },
  render: function Demo(args, context) {
    const { BaseNotification } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <BaseNotification {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, title: 'Something went wrong', variant: 'error' },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, compact: true } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}))();export{d as Compact,l as Default,u as Error,f as Variants,p as __namedExportsOrder,c as default};