import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Lt as n,a as r,n as i,o as a,t as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({AllTrends:()=>p,Default:()=>d,Negative:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{r(),i(),l=s(),u={title:`Badge/TrendChip`,component:n,tags:[`autodocs`]},d={args:{text:`+12.5%`,value:12.5},render:function(e,t){let{TrendChip:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={...d,args:{text:`-4.8%`,value:-4.8}},p={args:{text:`+12.5%`,value:12.5},render:function(e,t){let{TrendChip:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`space-y-5`,children:[`default`,`dark`].map(e=>(0,l.jsxs)(`div`,{className:`space-y-2`,children:[(0,l.jsx)(`div`,{className:`text-xs font-medium text-muted-foreground`,children:e}),(0,l.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,l.jsx)(n,{text:`+12.5%`,value:12.5,variant:e}),(0,l.jsx)(n,{text:`-4.8%`,value:-4.8,variant:e}),(0,l.jsx)(n,{text:`0.0%`,value:0,variant:e})]})]},e))})}},m=[`Default`,`Negative`,`AllTrends`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { text: '+12.5%', value: 12.5 },
  render: function Demo(args, context) {
    const { TrendChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <TrendChip {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ ...Default, args: { text: '-4.8%', value: -4.8 } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { text: '+12.5%', value: 12.5 },
  render: function Demo(_, context) {
    const { TrendChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-5">
        {(['default', 'dark'] as const).map((variant) => (
          <div key={variant} className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground">{variant}</div>
            <div className="flex flex-wrap gap-3">
              <TrendChip text="+12.5%" value={12.5} variant={variant} />
              <TrendChip text="-4.8%" value={-4.8} variant={variant} />
              <TrendChip text="0.0%" value={0} variant={variant} />
            </div>
          </div>
        ))}
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{p as AllTrends,d as Default,f as Negative,m as __namedExportsOrder,u as default,h as n,c as t};