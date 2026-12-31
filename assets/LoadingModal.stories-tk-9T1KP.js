import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Q as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Failed:()=>g,Retry:()=>_,Success:()=>h,__namedExportsOrder:()=>v,default:()=>p}),d,f,p,m,h,g,_,v,y=e((()=>{a(),o(),d=t(r(),1),f=l(),p={title:`Dialog/LoadingModal`,component:i,tags:[`autodocs`],args:{open:!1},argTypes:{state:{control:`select`,options:[`loading`,`success`,`failed`]}}},m={args:{state:`loading`},render:function(e,t){let{LoadingModal:n,Button:r}=t.globals.profile===`coffee`?c:s,[i,a]=(0,d.useState)(!1);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{onClick:()=>a(!0),children:`Show state`}),(0,f.jsx)(n,{...e,open:i,onOpenChange:a,onCancel:()=>a(!1)})]})}},h={...m,args:{state:`success`}},g={...m,args:{state:`failed`}},_={...g,args:{...g.args,errorText:`Unable to save`,retryText:`Try again`,onRetry:()=>void 0}},v=[`Default`,`Success`,`Failed`,`Retry`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { state: 'loading' },
  render: function Demo(args, context) {
    const { LoadingModal, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show state</Button>
        <LoadingModal
          {...args}
          open={open}
          onOpenChange={setOpen}
          onCancel={() => setOpen(false)}
        />
      </>
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { state: 'success' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { state: 'failed' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Failed,
  args: {
    ...Failed.args,
    errorText: 'Unable to save',
    retryText: 'Try again',
    onRetry: () => undefined,
  },
}`,..._.parameters?.docs?.source}}}}));y();export{m as Default,g as Failed,_ as Retry,h as Success,v as __namedExportsOrder,p as default,y as n,u as t};