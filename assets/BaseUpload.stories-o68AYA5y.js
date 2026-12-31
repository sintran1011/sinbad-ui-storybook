import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{B as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Disabled:()=>g,Single:()=>h,WithFiles:()=>_,__namedExportsOrder:()=>v,default:()=>p}),d,f,p,m,h,g,_,v,y=e((()=>{a(),o(),d=t(r(),1),f=l(),p={title:`Input/BaseUpload`,component:i,tags:[`autodocs`],args:{onFilesChange:()=>void 0}},m={args:{title:`Upload files`,description:`Choose or drag a file`,multiple:!0},render:function(e,t){let{BaseUpload:n}=t.globals.profile===`coffee`?c:s,[r,i]=(0,d.useState)(e.selectedFiles??[]);return(0,f.jsx)(n,{...e,selectedFiles:r,onFilesChange:i})}},h={...m,args:{...m.args,multiple:!1}},g={...m,args:{...m.args,disabled:!0}},_={...m,args:{...m.args,selectedFiles:[new File([`Report data`],`monthly-report.txt`,{type:`text/plain`}),new File([`Subtitle sample`],`subtitles.srt`,{type:`text/plain`})]}},v=[`Default`,`Single`,`Disabled`,`WithFiles`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { title: 'Upload files', description: 'Choose or drag a file', multiple: true },
  render: function Demo(args, context) {
    const { BaseUpload } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [files, setFiles] = useState<File[]>(args.selectedFiles ?? [])
    return <BaseUpload {...args} selectedFiles={files} onFilesChange={setFiles} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, multiple: false } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    selectedFiles: [
      new File(['Report data'], 'monthly-report.txt', { type: 'text/plain' }),
      new File(['Subtitle sample'], 'subtitles.srt', { type: 'text/plain' }),
    ],
  },
}`,..._.parameters?.docs?.source}}}}));y();export{m as Default,g as Disabled,h as Single,_ as WithFiles,v as __namedExportsOrder,p as default,y as n,u as t};