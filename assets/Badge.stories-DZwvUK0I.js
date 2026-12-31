import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Vt as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Variants:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Badge/Badge`,component:n,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`destructive`,`outline`,`ghost`,`link`]}}},d={args:{children:`Active`,variant:`default`},render:function(e,t){let{Badge:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={render:function(e,t){let{Badge:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[`default`,`secondary`,`destructive`,`outline`,`ghost`,`link`].map(e=>(0,l.jsx)(n,{variant:e,children:e},e))})}},p=[`Default`,`Variants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { children: 'Active', variant: 'default' },
  render: function Demo(args, context) {
    const { Badge } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Badge {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Badge } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap items-center gap-3">
        {(['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const).map(
          (variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ),
        )}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Variants,p as __namedExportsOrder,u as default,m as n,c as t};