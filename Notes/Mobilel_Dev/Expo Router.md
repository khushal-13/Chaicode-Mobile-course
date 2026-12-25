Built on top of React Navigation

Static Routes: /Profile.tsx
Nested Routes:  /Profile.tsx/Details.tsx
Dynamic Routes: /Profile/[id].tsx (takes a variable)
Nested Dynamic Routes

useLocalSearchParams() Hook: to get the dynamic routes value
		ex:     const { id } = useLocalSearchParams() takes the id variable value

NOTE: Always add dynamic route in a folder (Best practice)


Mutiple dynamic routes: /document/[]/[]/[]

Route group: (auth), (public)