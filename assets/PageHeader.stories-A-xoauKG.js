import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{N as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,WithActions:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Layout/PageHeader`,component:n,tags:[`autodocs`]},d={args:{title:`Monthly reports`,description:`Review and manage your reports`},render:function(e,t){let{PageHeader:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,children:(0,l.jsx)(r,{children:`New report`})})}},f={args:{...d.args},render:function(e,t){let{PageHeader:n,StarBorderButton:r,FileExportButton:i}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,children:(0,l.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,l.jsx)(r,{color:`blue`,children:`Create`}),(0,l.jsx)(i,{format:`excel`,children:`Export Excel`})]})})}},p=[`Default`,`WithActions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { title: 'Monthly reports', description: 'Review and manage your reports' },
  render: function Demo(args, context) {
    const { PageHeader, Button } = context.globals.profile === 'coffee' ? Coffee : Trading

    return (
      <PageHeader {...args}>
        <Button>New report</Button>
      </PageHeader>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as WithActions,p as __namedExportsOrder,u as default,m as n,c as t};