`Question`: Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

`Answer`: In typescript this `any` basically turns off the type system for that value. once a variable is typed as `any` you can:
1> Call `any` method on it
2> Access `ant` property
3> Assign it to `any` type
Typescript won't complain even if the code is wrong.That's why it is  called a type safety hole.
`unknown` is like a safe version of `any`. it represents a value you don't know yet but typescript forces you check it before using it.
Type `Narrowing` is the process of reducing a broad type like `unknown` or a union type into a more specific type using checks. Typescript uses these checks to understand what type a variable really is at a certain point in your code.
