import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,o as i,t as a,x as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,ValuesAndColors:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{n(),r(),l=s(),u={title:`Progress/BaseProgress`,component:o,tags:[`autodocs`],args:{value:68}},d={args:{value:68,className:`w-72`,indicatorClassName:`from-blue-500 to-cyan-400`},render:function(e,t){let{BaseProgress:n}=t.globals.profile===`coffee`?a:i;return(0,l.jsx)(n,{...e})}},f={render:function(e,t){let{BaseProgress:n}=t.globals.profile===`coffee`?a:i;return(0,l.jsx)(`div`,{className:`max-w-md space-y-4`,children:[{label:`0%`,value:0,color:`from-blue-500 to-cyan-400`},{label:`25% · Blue`,value:25,color:`from-blue-500 to-cyan-400`},{label:`50% · Green`,value:50,color:`from-emerald-500 to-teal-400`},{label:`75% · Orange`,value:75,color:`from-amber-500 to-orange-400`},{label:`100% · Purple`,value:100,color:`from-violet-500 to-fuchsia-400`}].map(({label:e,value:t,color:r})=>(0,l.jsxs)(`div`,{className:`space-y-2`,children:[(0,l.jsx)(`span`,{className:`text-sm`,children:e}),(0,l.jsx)(n,{value:t,indicatorClassName:r})]},e))})}},p=[`Default`,`ValuesAndColors`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { value: 68, className: 'w-72', indicatorClassName: 'from-blue-500 to-cyan-400' },
  render: function Demo(args, context) {
    const { BaseProgress } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <BaseProgress {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { BaseProgress } = context.globals.profile === 'coffee' ? Coffee : Trading
    const samples = [
      { label: '0%', value: 0, color: 'from-blue-500 to-cyan-400' },
      { label: '25% · Blue', value: 25, color: 'from-blue-500 to-cyan-400' },
      { label: '50% · Green', value: 50, color: 'from-emerald-500 to-teal-400' },
      { label: '75% · Orange', value: 75, color: 'from-amber-500 to-orange-400' },
      { label: '100% · Purple', value: 100, color: 'from-violet-500 to-fuchsia-400' },
    ]
    return (
      <div className="max-w-md space-y-4">
        {samples.map(({ label, value, color }) => (
          <div key={label} className="space-y-2">
            <span className="text-sm">{label}</span>
            <BaseProgress value={value} indicatorClassName={color} />
          </div>
        ))}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as ValuesAndColors,p as __namedExportsOrder,u as default,m as n,c as t};