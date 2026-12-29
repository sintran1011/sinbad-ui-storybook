import{n as e}from"./chunk-zsgVPwQN.js";import{$ as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{n(),r(),s=o(),c={title:`Dialog/BaseModal`,component:t,tags:[`autodocs`],args:{children:`Review the details before saving.`},argTypes:{size:{control:`select`,options:[`sm`,`md`,`lg`,`xl`,`full`]}}},l={args:{title:`Edit item`,size:`md`},render:function(e,t){let{BaseModal:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,trigger:(0,s.jsx)(r,{children:`Open modal`}),children:(0,s.jsx)(`p`,{children:`Review the details before saving.`})})}},u={args:{title:`Edit item`,children:`Example modal content`},render:function(e,t){let{BaseModal:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:[`sm`,`md`,`lg`,`xl`,`full`].map(e=>(0,s.jsx)(n,{title:e+` modal`,size:e,description:`Review the details before saving.`,trigger:(0,s.jsxs)(r,{variant:`outline`,children:[`Open `,e]}),children:(0,s.jsxs)(`p`,{children:[`Example content inside the `,e,` modal.`]})},e))})}},d={...l,args:{...l.args,presentation:`right-sheet`}},f=[`Default`,`Sizes`,`RightSheet`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { title: 'Edit item', size: 'md' },
  render: function Demo(args, context) {
    const { BaseModal, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseModal {...args} trigger={<Button>Open modal</Button>}>
        <p>Review the details before saving.</p>
      </BaseModal>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, presentation: 'right-sheet' },
}`,...d.parameters?.docs?.source}}}}))();export{l as Default,d as RightSheet,u as Sizes,f as __namedExportsOrder,c as default};