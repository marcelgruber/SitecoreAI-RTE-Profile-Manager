
# SitecoreAI RTE Profile Manager

A Chrome extension for managing CKEditor rich-text editor profiles for SitecoreAI. It allows you to create, edit, and delete editor profiles, and to assign them to sites. It also allows you to inspect the API responses for the editor profiles and sites.

## Known Issues / Limitations

- As of 2026-04-05, the first selected profile will be the default profile for ALL sites. See my [blog post](https://sitecore.marcelgruber.ca/posts/ck-editor-profiles-sitecoreai) for more details.
- There might be a bug on the Sites tab because I see cases where the assigned profiles for a site don't show even though in the API inspector, the last call to /api/v1/sites definitely returns a site with at least one profile assigned. It might have something to do with the way the response body is formatted when you have no profiles, just one profile, or multiple. Testing is needed.

## Wishlist

- It would be cool if the drag and drop editor looked like a real toolbar. I have the skeleton code to start building it, and all the necessary icons are already in the repo.
- Editing of [custom styles](https://doc.sitecore.com/sai/en/developers/sitecoreai/add-a-custom-style-to-the-rich-text-editor.html).
