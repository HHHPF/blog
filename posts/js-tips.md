## 1. 解构赋值简化代码

```javascript
// ❌ 冗长
const name = user.name;
const age = user.age;

// ✅ 简洁
const { name, age } = user;
```

## 2. 可选链操作符 `?.`

```javascript
// ❌ 繁琐的空值检查
const city = user && user.address && user.address.city;

// ✅ 可选链
const city = user?.address?.city;
```

## 3. 空值合并 `??`

```javascript
// ❌ || 会把 0 和 '' 当作 falsy
const count = input || 10;

// ✅ ?? 只处理 null / undefined
const count = input ?? 10;
```

## 4. 数组去重

```javascript
const arr = [1, 2, 2, 3, 3, 3];
const unique = [...new Set(arr)]; // [1, 2, 3]
```

## 5. 模板字面量

```javascript
const name = 'World';
// ❌ 'Hello, ' + name + '!'
// ✅
const greeting = `Hello, ${name}!`;
```

## 6. `Array.from` 创建序列

```javascript
// 生成 1-10 的数组
const nums = Array.from({ length: 10 }, (_, i) => i + 1);
```

## 7. `flatMap` 映射并展平

```javascript
const arr = ['hello world', 'foo bar'];
const words = arr.flatMap(s => s.split(' '));
// ['hello', 'world', 'foo', 'bar']
```

## 8. 对象动态属性名

```javascript
const key = 'score';
const obj = { [key]: 100 };  // { score: 100 }
```

## 9. `Promise.allSettled`

```javascript
const results = await Promise.allSettled([
  fetch('/api/a'),
  fetch('/api/b'),
]);
// 所有结果，无论成功或失败
```

## 10. 短路求值

```javascript
// 设置默认值
const name = inputName || 'Guest';

// 条件执行
isReady && doSomething();
```
