import{n as e}from"./chunk-zsgVPwQN.js";import{Vt as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Badge/Badge`,component:t,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`destructive`,`outline`,`ghost`,`link`]}}},l={args:{children:`Active`,variant:`default`},render:function(e,t){let{Badge:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={render:function(e,t){let{Badge:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[`default`,`secondary`,`destructive`,`outline`,`ghost`,`link`].map(e=>(0,s.jsx)(n,{variant:e,children:e},e))})}},d=[`Default`,`Variants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { children: 'Active', variant: 'default' },
  render: function Demo(args, context) {
    const { Badge } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Badge {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Variants,d as __namedExportsOrder,c as default};