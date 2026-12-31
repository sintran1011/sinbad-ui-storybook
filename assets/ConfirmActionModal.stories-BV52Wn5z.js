import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Gt as i,Kt as a,X as o,a as s,n as c,o as l,t as u}from"./coffee-B5WoxL2u.js";import{t as d}from"./jsx-runtime-CM0gwDA6.js";var f=n({Default:()=>g,Disabled:()=>y,Submitting:()=>v,Success:()=>_,__namedExportsOrder:()=>b,default:()=>h}),p,m,h,g,_,v,y,b,x=e((()=>{s(),c(),i(),p=t(r(),1),m=d(),h={title:`Dialog/ConfirmActionModal`,component:o,tags:[`autodocs`],args:{icon:null,open:!1,onOpenChange:()=>void 0,onConfirm:()=>void 0}},g={args:{title:`Delete item`,confirmLabel:`Delete`,headline:`Confirm deletion`,description:`This action removes the item.`,isSubmitting:!1},render:function(e,t){let{ConfirmActionModal:n,Button:r}=t.globals.profile===`coffee`?u:l,[i,o]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{onClick:()=>o(!0),children:`Open confirmation`}),(0,m.jsx)(n,{...e,open:i,icon:(0,m.jsx)(a,{}),onOpenChange:o,onConfirm:()=>o(!1)})]})}},_={...g,args:{...g.args,title:`Approve item`,confirmLabel:`Approve`,headline:`Confirm approval`,description:`This action approves the item.`,tone:`success`}},v={...g,args:{...g.args,isSubmitting:!0}},y={...g,args:{...g.args,confirmDisabled:!0}},b=[`Default`,`Success`,`Submitting`,`Disabled`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    title: 'Approve item',
    confirmLabel: 'Approve',
    headline: 'Confirm approval',
    description: 'This action approves the item.',
    tone: 'success',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, isSubmitting: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, confirmDisabled: true } }`,...y.parameters?.docs?.source}}}}));x();export{g as Default,y as Disabled,v as Submitting,_ as Success,b as __namedExportsOrder,h as default,x as n,f as t};