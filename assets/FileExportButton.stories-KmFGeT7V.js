import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Mt as n,a as r,n as i,o as a,t as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,FormatsAndStates:()=>p,Pdf:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{r(),i(),l=s(),u={title:`Button/FileExportButton`,component:n,tags:[`autodocs`],argTypes:{format:{control:`select`,options:[`excel`,`pdf`]}}},d={args:{format:`excel`,children:`Export Excel`},render:function(e,t){let{FileExportButton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={...d,args:{...d.args,format:`pdf`,children:`Export PDF`}},p={args:{format:`excel`,children:`Export Excel`},render:function(e,t){let{FileExportButton:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[`excel`,`pdf`].map(e=>(0,l.jsxs)(`div`,{className:`flex flex-col items-start gap-3 rounded-xl border border-border p-4`,children:[(0,l.jsxs)(n,{format:e,children:[`Export `,e.toUpperCase()]}),(0,l.jsx)(n,{format:e,isLoading:!0,children:`Exporting`}),(0,l.jsx)(n,{format:e,isSuccess:!0,children:`Exported`}),(0,l.jsx)(n,{format:e,disabled:!0,children:`Export disabled`})]},e))})}},m=[`Default`,`Pdf`,`FormatsAndStates`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { format: 'excel', children: 'Export Excel' },
  render: function Demo(args, context) {
    const { FileExportButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <FileExportButton {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, format: 'pdf', children: 'Export PDF' },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { format: 'excel', children: 'Export Excel' },
  render: function Demo(_, context) {
    const { FileExportButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {(['excel', 'pdf'] as const).map((format) => (
          <div
            key={format}
            className="flex flex-col items-start gap-3 rounded-xl border border-border p-4"
          >
            <FileExportButton format={format}>Export {format.toUpperCase()}</FileExportButton>
            <FileExportButton format={format} isLoading>
              Exporting
            </FileExportButton>
            <FileExportButton format={format} isSuccess>
              Exported
            </FileExportButton>
            <FileExportButton format={format} disabled>
              Export disabled
            </FileExportButton>
          </div>
        ))}
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{d as Default,p as FormatsAndStates,f as Pdf,m as __namedExportsOrder,u as default,h as n,c as t};