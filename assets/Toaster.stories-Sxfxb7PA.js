import{n as e}from"./chunk-zsgVPwQN.js";import{I as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Notification/Toaster`,component:t},l={render:(e,t)=>{let{Button:n,notify:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{onClick:()=>r.success(`Changes saved successfully`),children:`Show toast`})}},u={render:function(e,t){let{Button:n,notify:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`success`,`error`,`warning`,`info`].map(e=>(0,s.jsx)(n,{variant:`outline`,onClick:()=>r[e](e,{description:`Example notification`}),children:e},e))})}},d=[`Default`,`Variants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (_args, context) => {
    const { Button, notify } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Button onClick={() => notify.success('Changes saved successfully')}>Show toast</Button>
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Button, notify } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-3">
        {(['success', 'error', 'warning', 'info'] as const).map((variant) => (
          <Button
            key={variant}
            variant="outline"
            onClick={() => notify[variant](variant, { description: 'Example notification' })}
          >
            {variant}
          </Button>
        ))}
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Variants,d as __namedExportsOrder,c as default};