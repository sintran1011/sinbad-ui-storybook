import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{H as r,U as i,W as a,a as o,n as s,o as c,t as l}from"./coffee-BMbkrrZY.js";import{t as u}from"./jsx-runtime-CM0gwDA6.js";var d=t({Default:()=>m,__namedExportsOrder:()=>h,default:()=>p}),f,p,m,h,g=e((()=>{o(),s(),n(),i(),f=u(),p={title:`Form/Form`,component:r,tags:[`autodocs`]},m={render:function(e,t){let{Form:n,FormField:r,FormItem:i,FormLabel:o,FormControl:s,FormMessage:u,Input:d,Button:p}=t.globals.profile===`coffee`?l:c,m=a({defaultValues:{name:``}});return(0,f.jsx)(n,{...m,children:(0,f.jsxs)(`form`,{className:`max-w-sm space-y-3`,onSubmit:m.handleSubmit(()=>void 0),children:[(0,f.jsx)(r,{control:m.control,name:`name`,rules:{required:`Enter a name`},render:({field:e})=>(0,f.jsxs)(i,{children:[(0,f.jsx)(o,{children:`Name`}),(0,f.jsx)(s,{children:(0,f.jsx)(d,{...e,placeholder:`Your name`})}),(0,f.jsx)(u,{})]})}),(0,f.jsx)(p,{type:`submit`,children:`Save`})]})})}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Form, FormField, FormItem, FormLabel, FormControl, FormMessage, Input, Button } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    const form = useForm({ defaultValues: { name: '' } })
    return (
      <Form {...form}>
        <form className="max-w-sm space-y-3" onSubmit={form.handleSubmit(() => undefined)}>
          <FormField
            control={form.control}
            name="name"
            rules={{ required: 'Enter a name' }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Your name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Save</Button>
        </form>
      </Form>
    )
  },
}`,...m.parameters?.docs?.source}}}}));g();export{m as Default,h as __namedExportsOrder,p as default,g as n,d as t};