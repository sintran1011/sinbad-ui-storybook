import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Gt as r,Kt as i,X as a,a as o,n as s,o as c,t as l}from"./coffee-DTne4SGB.js";import{t as u}from"./jsx-runtime-CM0gwDA6.js";var d,f,p,m,h,g,_,v;e((()=>{o(),s(),r(),d=t(n(),1),f=u(),p={title:`Dialog/ConfirmActionModal`,component:a,tags:[`autodocs`],args:{icon:null,open:!1,onOpenChange:()=>void 0,onConfirm:()=>void 0}},m={args:{title:`Delete item`,confirmLabel:`Delete`,headline:`Confirm deletion`,description:`This action removes the item.`,isSubmitting:!1},render:function(e,t){let{ConfirmActionModal:n,Button:r}=t.globals.profile===`coffee`?l:c,[a,o]=(0,d.useState)(!1);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{onClick:()=>o(!0),children:`Open confirmation`}),(0,f.jsx)(n,{...e,open:a,icon:(0,f.jsx)(i,{}),onOpenChange:o,onConfirm:()=>o(!1)})]})}},h={...m,args:{...m.args,title:`Approve item`,confirmLabel:`Approve`,headline:`Confirm approval`,description:`This action approves the item.`,tone:`success`}},g={...m,args:{...m.args,isSubmitting:!0}},_={...m,args:{...m.args,confirmDisabled:!0}},v=[`Default`,`Success`,`Submitting`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Delete item',
    confirmLabel: 'Delete',
    headline: 'Confirm deletion',
    description: 'This action removes the item.',
    isSubmitting: false,
  },
  render: function Demo(args, context) {
    const { ConfirmActionModal, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open confirmation</Button>
        <ConfirmActionModal
          {...args}
          open={open}
          icon={<TriangleAlert />}
          onOpenChange={setOpen}
          onConfirm={() => setOpen(false)}
        />
      </>
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    title: 'Approve item',
    confirmLabel: 'Approve',
    headline: 'Confirm approval',
    description: 'This action approves the item.',
    tone: 'success',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSubmitting: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, confirmDisabled: true } }`,..._.parameters?.docs?.source}}}}))();export{m as Default,_ as Disabled,g as Submitting,h as Success,v as __namedExportsOrder,p as default};