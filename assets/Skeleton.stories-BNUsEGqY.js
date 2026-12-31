import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{K as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Layouts:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Feedback/Skeleton`,component:n,tags:[`autodocs`]},d={args:{className:`h-10 w-72`},render:function(e,t){let{Skeleton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`space-y-3`,children:[(0,l.jsx)(n,{className:`size-14 rounded-full`}),(0,l.jsx)(n,{...e}),(0,l.jsx)(n,{className:`h-4 w-48`})]})}},f={render:function(e,t){let{Skeleton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`grid max-w-4xl gap-6 sm:grid-cols-2`,children:[(0,l.jsxs)(`div`,{className:`space-y-3 rounded-xl border border-border p-4`,children:[(0,l.jsx)(`span`,{className:`text-sm`,children:`Profile`}),(0,l.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,l.jsx)(n,{className:`size-12 rounded-full`}),(0,l.jsxs)(`div`,{className:`flex-1 space-y-2`,children:[(0,l.jsx)(n,{className:`h-4 w-3/4`}),(0,l.jsx)(n,{className:`h-3 w-1/2`})]})]})]}),(0,l.jsxs)(`div`,{className:`space-y-3 rounded-xl border border-border p-4`,children:[(0,l.jsx)(`span`,{className:`text-sm`,children:`Card`}),(0,l.jsx)(n,{className:`h-24 w-full`}),(0,l.jsx)(n,{className:`h-4 w-3/4`}),(0,l.jsx)(n,{className:`h-3 w-1/2`})]}),(0,l.jsxs)(`div`,{className:`space-y-3 rounded-xl border border-border p-4 sm:col-span-2`,children:[(0,l.jsx)(`span`,{className:`text-sm`,children:`Table`}),[0,1,2].map(e=>(0,l.jsxs)(`div`,{className:`grid grid-cols-3 gap-4`,children:[(0,l.jsx)(n,{className:`h-7`}),(0,l.jsx)(n,{className:`h-7`}),(0,l.jsx)(n,{className:`h-7`})]},e))]})]})}},p=[`Default`,`Layouts`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { className: 'h-10 w-72' },
  render: function Demo(args, context) {
    const { Skeleton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-3">
        <Skeleton className="size-14 rounded-full" />
        <Skeleton {...args} />
        <Skeleton className="h-4 w-48" />
      </div>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Skeleton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-border p-4">
          <span className="text-sm">Profile</span>
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        </div>
        <div className="space-y-3 rounded-xl border border-border p-4">
          <span className="text-sm">Card</span>
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        <div className="space-y-3 rounded-xl border border-border p-4 sm:col-span-2">
          <span className="text-sm">Table</span>
          {[0, 1, 2].map((row) => (
            <div key={row} className="grid grid-cols-3 gap-4">
              <Skeleton className="h-7" />
              <Skeleton className="h-7" />
              <Skeleton className="h-7" />
            </div>
          ))}
        </div>
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Layouts,p as __namedExportsOrder,u as default,m as n,c as t};