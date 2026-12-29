import{n as e}from"./chunk-zsgVPwQN.js";import{S as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Progress/Progress`,component:t,tags:[`autodocs`]},l={args:{value:65,className:`w-72`},render:function(e,t){let{Progress:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={render:function(e,t){let{Progress:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`max-w-md space-y-4`,children:[0,25,50,75,100].map(e=>(0,s.jsxs)(`div`,{className:`space-y-2`,children:[(0,s.jsxs)(`span`,{className:`text-sm`,children:[e,`%`]}),(0,s.jsx)(n,{value:e,"aria-label":e+`% progress`})]},e))})}},d=[`Default`,`Values`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { value: 65, className: 'w-72' },
  render: function Demo(args, context) {
    const { Progress } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Progress {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Progress } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="max-w-md space-y-4">
        {[0, 25, 50, 75, 100].map((value) => (
          <div key={value} className="space-y-2">
            <span className="text-sm">{value}%</span>
            <Progress value={value} aria-label={value + '% progress'} />
          </div>
        ))}
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Values,d as __namedExportsOrder,c as default};