import{n as e}from"./chunk-zsgVPwQN.js";import{Mt as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{n(),r(),s=o(),c={title:`Button/FileExportButton`,component:t,tags:[`autodocs`],argTypes:{format:{control:`select`,options:[`excel`,`pdf`]}}},l={args:{format:`excel`,children:`Export Excel`},render:function(e,t){let{FileExportButton:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={...l,args:{...l.args,format:`pdf`,children:`Export PDF`}},d={args:{format:`excel`,children:`Export Excel`},render:function(e,t){let{FileExportButton:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[`excel`,`pdf`].map(e=>(0,s.jsxs)(`div`,{className:`flex flex-col items-start gap-3 rounded-xl border border-border p-4`,children:[(0,s.jsxs)(n,{format:e,children:[`Export `,e.toUpperCase()]}),(0,s.jsx)(n,{format:e,isLoading:!0,children:`Exporting`}),(0,s.jsx)(n,{format:e,isSuccess:!0,children:`Exported`}),(0,s.jsx)(n,{format:e,disabled:!0,children:`Export disabled`})]},e))})}},f=[`Default`,`Pdf`,`FormatsAndStates`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { format: 'excel', children: 'Export Excel' },
  render: function Demo(args, context) {
    const { FileExportButton } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <FileExportButton {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, format: 'pdf', children: 'Export PDF' },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}))();export{l as Default,d as FormatsAndStates,u as Pdf,f as __namedExportsOrder,c as default};