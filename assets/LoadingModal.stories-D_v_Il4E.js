import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Q as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m,h,g;e((()=>{i(),a(),l=t(n(),1),u=c(),d={title:`Dialog/LoadingModal`,component:r,tags:[`autodocs`],args:{open:!1},argTypes:{state:{control:`select`,options:[`loading`,`success`,`failed`]}}},f={args:{state:`loading`},render:function(e,t){let{LoadingModal:n,Button:r}=t.globals.profile===`coffee`?s:o,[i,a]=(0,l.useState)(!1);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(r,{onClick:()=>a(!0),children:`Show state`}),(0,u.jsx)(n,{...e,open:i,onOpenChange:a,onCancel:()=>a(!1)})]})}},p={...f,args:{state:`success`}},m={...f,args:{state:`failed`}},h={...m,args:{...m.args,errorText:`Unable to save`,retryText:`Try again`,onRetry:()=>void 0}},g=[`Default`,`Success`,`Failed`,`Retry`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { state: 'success' } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ ...Default, args: { state: 'failed' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Failed,
  args: {
    ...Failed.args,
    errorText: 'Unable to save',
    retryText: 'Try again',
    onRetry: () => undefined,
  },
}`,...h.parameters?.docs?.source}}}}))();export{f as Default,m as Failed,h as Retry,p as Success,g as __namedExportsOrder,d as default};