import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{$ as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,RightSheet:()=>p,Sizes:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{r(),i(),l=s(),u={title:`Dialog/BaseModal`,component:n,tags:[`autodocs`],args:{children:`Review the details before saving.`},argTypes:{size:{control:`select`,options:[`sm`,`md`,`lg`,`xl`,`full`]}}},d={args:{title:`Edit item`,size:`md`},render:function(e,t){let{BaseModal:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,trigger:(0,l.jsx)(r,{children:`Open modal`}),children:(0,l.jsx)(`p`,{children:`Review the details before saving.`})})}},f={args:{title:`Edit item`,children:`Example modal content`},render:function(e,t){let{BaseModal:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`sm`,`md`,`lg`,`xl`,`full`].map(e=>(0,l.jsx)(n,{title:e+` modal`,size:e,description:`Review the details before saving.`,trigger:(0,l.jsxs)(r,{variant:`outline`,children:[`Open `,e]}),children:(0,l.jsxs)(`p`,{children:[`Example content inside the `,e,` modal.`]})},e))})}},p={...d,args:{...d.args,presentation:`right-sheet`}},m=[`Default`,`Sizes`,`RightSheet`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { title: 'Edit item', size: 'md' },
  render: function Demo(args, context) {
    const { BaseModal, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseModal {...args} trigger={<Button>Open modal</Button>}>
        <p>Review the details before saving.</p>
      </BaseModal>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { title: 'Edit item', children: 'Example modal content' },
  render: function Demo(_, context) {
    const { BaseModal, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-3">
        {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
          <BaseModal
            key={size}
            title={size + ' modal'}
            size={size}
            description="Review the details before saving."
            trigger={<Button variant="outline">Open {size}</Button>}
          >
            <p>Example content inside the {size} modal.</p>
          </BaseModal>
        ))}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, presentation: 'right-sheet' },
}`,...p.parameters?.docs?.source}}}}));h();export{d as Default,p as RightSheet,f as Sizes,m as __namedExportsOrder,u as default,h as n,c as t};