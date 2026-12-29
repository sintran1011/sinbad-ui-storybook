import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{C as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m,h;e((()=>{i(),a(),l=t(n(),1),u=c(),d={title:`Pagination/Pagination`,component:r,tags:[`autodocs`],args:{page:1,onPageChange:()=>void 0}},f={args:{totalPages:10,totalItems:100,pageSize:10},render:function(e,t){let{Pagination:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,l.useState)(1);return(0,u.jsx)(n,{...e,page:r,onPageChange:i})}},p={...f,args:{...f.args,totalPages:3,totalItems:25}},m={...f,args:{...f.args,totalPages:50,totalItems:500}},h=[`Default`,`FewPages`,`ManyPages`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { totalPages: 10, totalItems: 100, pageSize: 10 },
  render: function Demo(args, context) {
    const { Pagination } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [page, setPage] = useState(1)
    return <Pagination {...args} page={page} onPageChange={setPage} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, totalPages: 3, totalItems: 25 },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, totalPages: 50, totalItems: 500 },
}`,...m.parameters?.docs?.source}}}}))();export{f as Default,p as FewPages,m as ManyPages,h as __namedExportsOrder,d as default};