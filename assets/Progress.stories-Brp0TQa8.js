import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{S as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Values:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Progress/Progress`,component:n,tags:[`autodocs`]},d={args:{value:65,className:`w-72`},render:function(e,t){let{Progress:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={render:function(e,t){let{Progress:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`max-w-md space-y-4`,children:[0,25,50,75,100].map(e=>(0,l.jsxs)(`div`,{className:`space-y-2`,children:[(0,l.jsxs)(`span`,{className:`text-sm`,children:[e,`%`]}),(0,l.jsx)(n,{value:e,"aria-label":e+`% progress`})]},e))})}},p=[`Default`,`Values`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { value: 65, className: 'w-72' },
  render: function Demo(args, context) {
    const { Progress } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Progress {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Values,p as __namedExportsOrder,u as default,m as n,c as t};