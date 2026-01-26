# AI Coding Assistant Guidelines

## Tasks define

### 1, Create new screen UI

- Clone the ./src/screens/_CloneMe.tsx to ./src/screens/[screen-name].tsx
- Define the screen info in ./src/screens/info.tsx + ./src/screens/index.tsx
- Using components from ./src/components/ui-kit to build the screen (avoid to create new components). For example:

```javascript
<Box padding='4x' justifyContent='center'>
  <RView>
    <Input
      label='Username'
      placeholder='Enter your username'
      value={username}
      onChangeText={setUsername}
    />
    <Space size='2x' />
    <Input
      label='Password'
      placeholder='Enter your password'
      value={password}
      onChangeText={setPassword}
    />
  </RView>
</Box>
```
read the @/components/ui-kit folder to understand the components and how to use them.

### 2, Handle API

- check the API at folder ./src/stores/api-client/api/[feature]API.ts
- call the API like this:
```
const res = await apiClient.Api.Feature.list(params);
```
- handle the logic of the page to fit the API


### Important Notes for Lint-Free Code:

#### Valid RText Types:
- Use only: `d1`, `d2`, `d3`, `d4`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `l1`, `l2`, `l3`, `l4`, `l5`, `l6`
- ❌ Avoid: `body2`, `caption`, `title` (these are NOT valid)

#### Valid Color Names:
- **Content colors**: `contentPrimary`, `contentSecondary`, `contentTertiary`
- **Background colors**: `backgroundLight`, `backgroundDark`, `backgroundGray`, `backgroundPLight`, `backgroundPDark`, `backgroundTertiary`
- **Border colors**: `borderPrimary`, `borderSecondary`, `borderColor`
- **Basic colors**: `black`, `white`, `gray`, `blue`, `red`, `green`, `yellow`, `orange`, `pink`, `purple`
- **Color variations**: `black25`, `black50`, `black100`...`black950`, `blue50`, `blue100`...`blue900`
- ❌ Avoid: `textSecondary`, `textTertiary`, `background1`, `background2` (these are NOT valid)

#### Translation Function:
- Use `t()` function only with valid translation keys
- For static text, use string literals directly: `"Image Generator"` instead of `{t('Image Generator')}`
- Check available translation keys before using `t()`

#### Upload Component:
- Always provide `accept` prop: `accept={['images']}` for images only
- Include `onComplete` and `onError` handlers
- Wrap content in a styled Box for better UX

#### Example of Correct Usage:
```typescript
<RText type='l3' color='contentSecondary'>Secondary text</RText>
<Box backgroundColor='backgroundGray' borderColor='borderPrimary'>
  <Upload accept={['images']} onComplete={handleUpload}>
    <Box backgroundColor='backgroundLight' padding='4x'>
      <RText type='l4' color='contentTertiary'>Upload prompt</RText>
    </Box>
  </Upload>
</Box>
```
