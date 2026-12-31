import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{I as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Variants:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Notification/Toaster`,component:n},d={render:(e,t)=>{let{Button:n,notify:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{onClick:()=>r.success(`Changes saved successfully`),children:`Show toast`})}},f={render:function(e,t){let{Button:n,notify:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`success`,`error`,`warning`,`info`].map(e=>(0,l.jsx)(n,{variant:`outline`,onClick:()=>r[e](e,{description:`Example notification`}),children:e},e))})}},p=[`Default`,`Variants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (_args, context) => {
    const { Button, notify } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Button onClick={() => notify.success('Changes saved successfully')}>Show toast</Button>
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Variants,p as __namedExportsOrder,u as default,m as n,c as t};