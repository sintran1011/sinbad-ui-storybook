import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,o as r,t as i,x as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{t(),n(),s=o(),c={title:`Progress/BaseProgress`,component:a,tags:[`autodocs`],args:{value:68}},l={args:{value:68,className:`w-72`,indicatorClassName:`from-blue-500 to-cyan-400`},render:function(e,t){let{BaseProgress:n}=t.globals.profile===`coffee`?i:r;return(0,s.jsx)(n,{...e})}},u={render:function(e,t){let{BaseProgress:n}=t.globals.profile===`coffee`?i:r;return(0,s.jsx)(`div`,{className:`max-w-md space-y-4`,children:[{label:`0%`,value:0,color:`from-blue-500 to-cyan-400`},{label:`25% · Blue`,value:25,color:`from-blue-500 to-cyan-400`},{label:`50% · Green`,value:50,color:`from-emerald-500 to-teal-400`},{label:`75% · Orange`,value:75,color:`from-amber-500 to-orange-400`},{label:`100% · Purple`,value:100,color:`from-violet-500 to-fuchsia-400`}].map(({label:e,value:t,color:r})=>(0,s.jsxs)(`div`,{className:`space-y-2`,children:[(0,s.jsx)(`span`,{className:`text-sm`,children:e}),(0,s.jsx)(n,{value:t,indicatorClassName:r})]},e))})}},d=[`Default`,`ValuesAndColors`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { value: 68, className: 'w-72', indicatorClassName: 'from-blue-500 to-cyan-400' },
  render: function Demo(args, context) {
    const { BaseProgress } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <BaseProgress {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as ValuesAndColors,d as __namedExportsOrder,c as default};