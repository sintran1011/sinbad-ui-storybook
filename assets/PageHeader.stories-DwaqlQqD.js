import{n as e}from"./chunk-zsgVPwQN.js";import{N as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Layout/PageHeader`,component:t,tags:[`autodocs`]},l={args:{title:`Monthly reports`,description:`Review and manage your reports`},render:function(e,t){let{PageHeader:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,children:(0,s.jsx)(r,{children:`New report`})})}},u={args:{...l.args},render:function(e,t){let{PageHeader:n,StarBorderButton:r,FileExportButton:o}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,children:(0,s.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,s.jsx)(r,{color:`blue`,children:`Create`}),(0,s.jsx)(o,{format:`excel`,children:`Export Excel`})]})})}},d=[`Default`,`WithActions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { title: 'Monthly reports', description: 'Review and manage your reports' },
  render: function Demo(args, context) {
    const { PageHeader, Button } = context.globals.profile === 'coffee' ? Coffee : Trading

    return (
      <PageHeader {...args}>
        <Button>New report</Button>
      </PageHeader>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { ...Default.args },
  render: function Demo(args, context) {
    const { PageHeader, StarBorderButton, FileExportButton } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <PageHeader {...args}>
        <div className="flex flex-wrap gap-3">
          <StarBorderButton color="blue">Create</StarBorderButton>
          <FileExportButton format="excel">Export Excel</FileExportButton>
        </div>
      </PageHeader>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as WithActions,d as __namedExportsOrder,c as default};