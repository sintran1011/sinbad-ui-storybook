import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{C as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,FewPages:()=>h,ManyPages:()=>g,__namedExportsOrder:()=>_,default:()=>p}),d,f,p,m,h,g,_,v=e((()=>{a(),o(),d=t(r(),1),f=l(),p={title:`Pagination/Pagination`,component:i,tags:[`autodocs`],args:{page:1,onPageChange:()=>void 0}},m={args:{totalPages:10,totalItems:100,pageSize:10},render:function(e,t){let{Pagination:n}=t.globals.profile===`coffee`?c:s,[r,i]=(0,d.useState)(1);return(0,f.jsx)(n,{...e,page:r,onPageChange:i})}},h={...m,args:{...m.args,totalPages:3,totalItems:25}},g={...m,args:{...m.args,totalPages:50,totalItems:500}},_=[`Default`,`FewPages`,`ManyPages`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { totalPages: 10, totalItems: 100, pageSize: 10 },
  render: function Demo(args, context) {
    const { Pagination } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [page, setPage] = useState(1)
    return <Pagination {...args} page={page} onPageChange={setPage} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, totalPages: 3, totalItems: 25 },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, totalPages: 50, totalItems: 500 },
}`,...g.parameters?.docs?.source}}}}));v();export{m as Default,h as FewPages,g as ManyPages,_ as __namedExportsOrder,p as default,v as n,u as t};