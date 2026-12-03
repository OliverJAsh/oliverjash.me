---
title: Reasons to prefer explicit type annotations for objects
date: 2023-08-15
---

Consider this example where the `myUser` variable has no type annotation:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type User = {
    name: string;
    age: number;
}">User</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) name: string">name</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) age: number">age</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">number</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const logUserName: (user: User) => void">logUserName</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) user: User">user</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type User = {
    name: string;
    age: number;
}">User</data-lsp></span><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="var console: Console">console</data-lsp></span><span style="color:#000000">.</span><span style="color:#795E26"><data-lsp lsp="(method) Console.log(...data: any[]): void">log</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="(parameter) user: User">user</data-lsp></span><span style="color:#000000">.</span><span style="color:#001080"><data-lsp lsp="(property) name: string">name</data-lsp></span><span style="color:#000000">);</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const myUser: {
    name: string;
    age: number;
}">myUser</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) name: string">name</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "bob"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) age: number">age</data-lsp></span><span style="color:#001080">:</span><span style="color:#098658"> 123</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#795E26"><data-lsp lsp="const logUserName: (user: User) => void">logUserName</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="const myUser: {
    name: string;
    age: number;
}">myUser</data-lsp></span><span style="color:#000000">);</span></div></code></div></pre>

This builds with no type errors despite the fact that `myUser` has no type annotation. This is because TypeScript is a structural type system. TypeScript infers the type of the `myUser` variable and—when we try to pass that into `logUserName`—TypeScript determines that it is structurally equal to the parameter of `logUserName` which has type `User`. This convenience helps to make TypeScript easier to adopt.

So, does it really matter that `myUser` is not explicitly annotated with the `User` type? At first glance, this seems fine. It looks like we still have type safety. If we add a new property to the `User` type but we forget to update `myUser`, we'll get a type error when we try to pass `myUser` into `logUserName`.

However, if we dig deeper we will find a number of reasons to prefer explicit type annotations for objects.

## Language server features

Going back to our previous example, if you we try use TypeScript's rename feature to rename a property inside of the `User` type, TypeScript is unable to update the name of the corresponding property in the `myUser` value:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type User = {
    fullName: string;
    age: number;
}">User</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) fullName: string">fullName</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) age: number">age</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">number</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const logUserName: (user: User) => void">logUserName</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) user: User">user</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type User = {
    fullName: string;
    age: number;
}">User</data-lsp></span><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="var console: Console">console</data-lsp></span><span style="color:#000000">.</span><span style="color:#795E26"><data-lsp lsp="(method) Console.log(...data: any[]): void">log</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="(parameter) user: User">user</data-lsp></span><span style="color:#000000">.</span><span style="color:#001080"><data-lsp lsp="(property) fullName: string">fullName</data-lsp></span><span style="color:#000000">);</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#008000">// ❌ `name` has not been renamed.</span></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const myUser: {
    name: string;
    age: number;
}">myUser</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) name: string">name</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "bob"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) age: number">age</data-lsp></span><span style="color:#001080">:</span><span style="color:#098658"> 123</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#795E26"><data-lsp lsp="const logUserName: (user: User) => void">logUserName</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-err>myUser</data-err></span><span style="color:#000000">);</span></div><div class="error"><span>Argument of type '{ name: string; age: number; }' is not assignable to parameter of type 'User'.
  Property 'fullName' is missing in type '{ name: string; age: number; }' but required in type 'User'.</span><span class="code">2345</span></div><span class="error-behind" aria-hidden="true">Argument of type '{ name: string; age: number; }' is not assignable to parameter of type 'User'.
  Property 'fullName' is missing in type '{ name: string; age: number; }' but required in type 'User'.</span></code></div></pre>

This happens because TypeScript does not understand that the object value `myUser` relates to the `User` type, because we haven't told it (i.e. the object is not annotated).

As you can see above, we do get a type error when we try to pass `myUser` into `logUserName`, so we're at least reminded to update `myUser`. However, renaming is a frequent operation during refactoring, so it's preferable if renames can be fully automated, especially in large code bases where the object type may be used in many places.

It is for the same reason that other language server features like "go to definition" and "find references" on object properties will also not work reliably. This makes it harder to navigate around the code, harming readability and the developer experience when debugging.

## Bugs caused by excess properties

Previously we observed that changes to the type resulted in a type error, which serves as a useful reminder that we need to update our values to match the new type. However, there are some cases where TypeScript is not able to do this, meaning it's possible for bugs to slip in. Specifically, this happens because excess properties are allowed for objects without type annotations.

Below are some examples of different scenarios where you might encounter this.

### Example with optional properties

Consider this example where the `myConfig` variable has no type annotation:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type Config = {
    foo?: string;
    bar: string;
}">Config</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo?: string | undefined">foo</data-lsp></span><span style="color:#000000">?: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const updateConfig: (config: Config) => void">updateConfig</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) config: Config">config</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type Config = {
    foo?: string;
    bar: string;
}">Config</data-lsp></span><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> {};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const myConfig: {
    foo: string;
    bar: string;
}">myConfig</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "yay"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "woo"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#795E26"><data-lsp lsp="const updateConfig: (config: Config) => void">updateConfig</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="const myConfig: {
    foo: string;
    bar: string;
}">myConfig</data-lsp></span><span style="color:#000000">);</span></div></code></div></pre>

Now imagine that we decide to rename the optional `foo` property in the `Config` type using TypeScript's rename feature. Watch what happens:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type Config = {
    fooNEW?: string;
    bar: string;
}">Config</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) fooNEW?: string | undefined">fooNEW</data-lsp></span><span style="color:#000000">?: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const updateConfig: (config: Config) => void">updateConfig</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) config: Config">config</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type Config = {
    fooNEW?: string;
    bar: string;
}">Config</data-lsp></span><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> {};</span></div><div class="line"></div><div class="line"><span style="color:#008000">// ❌ `foo` has not been renamed.</span></div><div class="line"><span style="color:#008000">// ❌ No type error to alert us to the problem.</span></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const myConfig: {
    foo: string;
    bar: string;
}">myConfig</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "yay"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "woo"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#795E26"><data-lsp lsp="const updateConfig: (config: Config) => void">updateConfig</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="const myConfig: {
    foo: string;
    bar: string;
}">myConfig</data-lsp></span><span style="color:#000000">);</span></div></code></div></pre>

We probably have a bug in our code now—`myConfig` is still using the old property name (`foo`)—and there's no type error to alert us.

### Example with spread

Consider this example where the `newState` variable has no type annotation:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type State = {
    foo: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"><span style="color:#0000FF">declare</span><span style="color:#0000FF"> const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const state: State">state</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type State = {
    foo: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000">;</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const newState: {
    foo: string;
    bar: string;
}">newState</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#000000">  ...</span><span style="color:#001080"><data-lsp lsp="const state: State">state</data-lsp></span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "abc"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div></code></div></pre>

Now imagine that we decide to rename the `foo` property in the `State` type using TypeScript's rename feature. Watch what happens:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type State = {
    fooNEW: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) fooNEW: string">fooNEW</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"><span style="color:#0000FF">declare</span><span style="color:#0000FF"> const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const state: State">state</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type State = {
    fooNEW: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000">;</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const newState: {
    foo: string;
    fooNEW: string;
    bar: string;
}">newState</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#000000">  ...</span><span style="color:#001080"><data-lsp lsp="const state: State">state</data-lsp></span><span style="color:#000000">,</span></div><div class="line"><span style="color:#008000">  // ❌ `foo` has not been renamed.</span></div><div class="line"><span style="color:#008000">  // ❌ No type error to alert us to the problem.</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "abc"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div></code></div></pre>

We probably have a bug in our code now—`newState` is still using the old property name (`foo`)—and there's no type error to alert us.

### A real world example

Here's a reduced test case of a real bug we encountered in production at Unsplash:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type State = {
    foo: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">;</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">type</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="type Action = {
    tag: &quot;UpdateFoo&quot;;
} | {
    tag: &quot;UpdateBar&quot;;
}">Action</data-lsp></span><span style="color:#000000"> = { </span><span style="color:#001080"><data-lsp lsp="(property) tag: &quot;UpdateFoo&quot;">tag</data-lsp></span><span style="color:#000000">: </span><span style="color:#A31515">"UpdateFoo"</span><span style="color:#000000"> } | { </span><span style="color:#001080"><data-lsp lsp="(property) tag: &quot;UpdateBar&quot;">tag</data-lsp></span><span style="color:#000000">: </span><span style="color:#A31515">"UpdateBar"</span><span style="color:#000000"> };</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">declare</span><span style="color:#0000FF"> const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const matchAction: <T>(action: Action, matchers: Record<Action[&quot;tag&quot;], () => T>) => T">matchAction</data-lsp></span><span style="color:#000000">: &lt;</span><span style="color:#267F99"><data-lsp lsp="(type parameter) T in <T>(action: Action, matchers: Record<Action[&quot;tag&quot;], () => T>): T">T</data-lsp></span><span style="color:#000000">&gt;(</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(parameter) action: Action">action</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type Action = {
    tag: &quot;UpdateFoo&quot;;
} | {
    tag: &quot;UpdateBar&quot;;
}">Action</data-lsp></span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(parameter) matchers: Record<&quot;UpdateFoo&quot; | &quot;UpdateBar&quot;, () => T>">matchers</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type Record<K extends keyof any, T> = { [P in K]: T; }">Record</data-lsp></span><span style="color:#000000">&lt;</span><span style="color:#267F99"><data-lsp lsp="type Action = {
    tag: &quot;UpdateFoo&quot;;
} | {
    tag: &quot;UpdateBar&quot;;
}">Action</data-lsp></span><span style="color:#000000">[</span><span style="color:#A31515">"tag"</span><span style="color:#000000">], () </span><span style="color:#0000FF">=&gt;</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="(type parameter) T in <T>(action: Action, matchers: Record<Action[&quot;tag&quot;], () => T>): T">T</data-lsp></span><span style="color:#000000">&gt;</span></div><div class="line"><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#267F99"> </span><span style="color:#267F99"><data-lsp lsp="(type parameter) T in <T>(action: Action, matchers: Record<Action[&quot;tag&quot;], () => T>): T">T</data-lsp></span><span style="color:#000000">;</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const reducer: (state: State, action: Action) => State">reducer</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) state: State">state</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type State = {
    foo: string;
    bar: string;
}">State</data-lsp></span><span style="color:#000000">, </span><span style="color:#001080"><data-lsp lsp="(parameter) action: Action">action</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99"><data-lsp lsp="type Action = {
    tag: &quot;UpdateFoo&quot;;
} | {
    tag: &quot;UpdateBar&quot;;
}">Action</data-lsp></span><span style="color:#000000">): </span><span style="color:#267F99"><data-lsp lsp="type State = {
    foo: string;
    bar: string;
}">State</data-lsp></span><span style="color:#0000FF"> =&gt;</span></div><div class="line"><span style="color:#795E26">  </span><span style="color:#795E26"><data-lsp lsp="const matchAction: <{
    bar: string;
    foo: string;
}>(action: Action, matchers: Record<&quot;UpdateFoo&quot; | &quot;UpdateBar&quot;, () => {
    bar: string;
    foo: string;
}>) => {
    bar: string;
    foo: string;
}">matchAction</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="(parameter) action: Action">action</data-lsp></span><span style="color:#000000">, {</span></div><div class="line"><span style="color:#795E26">    </span><span style="color:#795E26"><data-lsp lsp="(property) UpdateFoo: () => {
    bar: string;
    foo: string;
}">UpdateFoo</data-lsp></span><span style="color:#001080">:</span><span style="color:#000000"> () </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> ({</span></div><div class="line"><span style="color:#000000">      ...</span><span style="color:#001080"><data-lsp lsp="(parameter) state: State">state</data-lsp></span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">      </span><span style="color:#001080"><data-lsp lsp="(property) foo: string">foo</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "abc"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">    }),</span></div><div class="line"><span style="color:#795E26">    </span><span style="color:#795E26"><data-lsp lsp="(property) UpdateBar: () => {
    bar: string;
    foo: string;
}">UpdateBar</data-lsp></span><span style="color:#001080">:</span><span style="color:#000000"> () </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> ({</span></div><div class="line"><span style="color:#000000">      ...</span><span style="color:#001080"><data-lsp lsp="(parameter) state: State">state</data-lsp></span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">      </span><span style="color:#001080"><data-lsp lsp="(property) bar: string">bar</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "abc"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">    }),</span></div><div class="line"><span style="color:#000000">  });</span></div></code></div></pre>

Similar to the previous example, if we rename the `foo` property in the `State` type, the objects inside `reducer` will not be updated.

This is despite the fact that `reducer` has a return type. The reason the return type isn't sufficient is because it doesn't flow through to the objects returned by `UpdateFoo` and `UpdateBar`.

## Lint rule

To enforce type annotations for all objects, we wrote a lint rule for use at Unsplash: [`require-object-type-annotations`](https://github.com/unsplash/eslint-plugin-require-object-type-annotations). This lint rule uses type information to determine whether a given `ObjectExpression` node has a contextual type. We've been using this lint rule at Unsplash to great success. It's not perfect—there are some false negatives (see the skipped tests)—but it is able to catch the majority of instances.

I attempted to contribute this lint rule to `@typescript-eslint` ([WIP PR](https://github.com/typescript-eslint/typescript-eslint/pull/5666)) but unfortunately it got stuck due to concerns about performance caused by the rule's usage of type information. There's a suggestion that it might be possible to implement this lint rule without type information, but I worry this would have too many false negatives. I'm hopeful that someone can prove me wrong. In any case, whilst this lint rule is expensive, it hasn't caused any problems for us at Unsplash (in a very large codebase). It's a cost we're willing to pay.

### Objects without types

In some cases we don't want to define a type for an object, because the object is very briefly used or because we want to derive the type from the object value. For example:

<pre class="shiki lsp twoslash light-plus" style="background-color:#FFFFFF;color:#000000" tabindex="0" data-language="ts"><div class="code-container"><code><div class="line"><span style="color:#0000FF">const</span><span style="color:#0070C1"> </span><span style="color:#0070C1"><data-lsp lsp="const routes: {
    Home: string;
    About: string;
    UserProfile: string;
}">routes</data-lsp></span><span style="color:#000000"> = {</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) Home: string">Home</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "/home"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) About: string">About</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "/about"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#001080">  </span><span style="color:#001080"><data-lsp lsp="(property) UserProfile: string">UserProfile</data-lsp></span><span style="color:#001080">:</span><span style="color:#A31515"> "/@:username"</span><span style="color:#000000">,</span></div><div class="line"><span style="color:#000000">};</span></div><div class="line"></div><div class="line"><span style="color:#0000FF">const</span><span style="color:#795E26"> </span><span style="color:#795E26"><data-lsp lsp="const handleRequest: (pathPattern: string) => void">handleRequest</data-lsp></span><span style="color:#000000"> = (</span><span style="color:#001080"><data-lsp lsp="(parameter) pathPattern: string">pathPattern</data-lsp></span><span style="color:#000000">: </span><span style="color:#267F99">string</span><span style="color:#000000">) </span><span style="color:#0000FF">=&gt;</span><span style="color:#000000"> {};</span></div><div class="line"></div><div class="line"><span style="color:#795E26"><data-lsp lsp="const handleRequest: (pathPattern: string) => void">handleRequest</data-lsp></span><span style="color:#000000">(</span><span style="color:#001080"><data-lsp lsp="const routes: {
    Home: string;
    About: string;
    UserProfile: string;
}">routes</data-lsp></span><span style="color:#000000">.</span><span style="color:#001080"><data-lsp lsp="(property) Home: string">Home</data-lsp></span><span style="color:#000000">);</span></div></code></div></pre>

In this example, language server features (like "go to definition", "find references" and "rename") still work on the object properties.

To accommodate for this we can conditionally disable the lint rule. In our experience at Unsplash, this represents a small minority of objects. Most of the time we are defining types upfront so this is not much of an issue, but your milage may vary.
