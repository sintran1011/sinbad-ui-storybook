import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{B as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m,h,g;e((()=>{i(),a(),l=t(n(),1),u=c(),d={title:`Input/BaseUpload`,component:r,tags:[`autodocs`],args:{onFilesChange:()=>void 0}},f={args:{title:`Upload files`,description:`Choose or drag a file`,multiple:!0},render:function(e,t){let{BaseUpload:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,l.useState)(e.selectedFiles??[]);return(0,u.jsx)(n,{...e,selectedFiles:r,onFilesChange:i})}},p={...f,args:{...f.args,multiple:!1}},m={...f,args:{...f.args,disabled:!0}},h={...f,args:{...f.args,selectedFiles:[new File([`Report data`],`monthly-report.txt`,{type:`text/plain`}),new File([`Subtitle sample`],`subtitles.srt`,{type:`text/plain`})]}},g=[`Default`,`Single`,`Disabled`,`WithFiles`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { title: 'Upload files', description: 'Choose or drag a file', multiple: true },
  render: function Demo(args, context) {
    const { BaseUpload } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [files, setFiles] = useState<File[]>(args.selectedFiles ?? [])
    return <BaseUpload {...args} selectedFiles={files} onFilesChange={setFiles} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, multiple: false } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    selectedFiles: [
      new File(['Report data'], 'monthly-report.txt', { type: 'text/plain' }),
      new File(['Subtitle sample'], 'subtitles.srt', { type: 'text/plain' }),
    ],
  },
}`,...h.parameters?.docs?.source}}}}))();export{f as Default,m as Disabled,p as Single,h as WithFiles,g as __namedExportsOrder,d as default};