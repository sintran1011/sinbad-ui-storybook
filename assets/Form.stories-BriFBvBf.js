import{n as e}from"./chunk-zsgVPwQN.js";import{t}from"./react-CWGYqHWL.js";import{H as n,U as r,W as i,a,n as o,o as s,t as c}from"./coffee-DTne4SGB.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u,d,f,p;e((()=>{a(),o(),t(),r(),u=l(),d={title:`Form/Form`,component:n,tags:[`autodocs`]},f={render:function(e,t){let{Form:n,FormField:r,FormItem:a,FormLabel:o,FormControl:l,FormMessage:d,Input:f,Button:p}=t.globals.profile===`coffee`?c:s,m=i({defaultValues:{name:``}});return(0,u.jsx)(n,{...m,children:(0,u.jsxs)(`form`,{className:`max-w-sm space-y-3`,onSubmit:m.handleSubmit(()=>void 0),children:[(0,u.jsx)(r,{control:m.control,name:`name`,rules:{required:`Enter a name`},render:({field:e})=>(0,u.jsxs)(a,{children:[(0,u.jsx)(o,{children:`Name`}),(0,u.jsx)(l,{children:(0,u.jsx)(f,{...e,placeholder:`Your name`})}),(0,u.jsx)(d,{})]})}),(0,u.jsx)(p,{type:`submit`,children:`Save`})]})})}},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}))();export{f as Default,p as __namedExportsOrder,d as default};