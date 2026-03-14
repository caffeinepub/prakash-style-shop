# PRAKASH STYLE SHOP

## Current State
The site is a hair style showcase with: hero, styles gallery, how-to accordion guides, pro tips, and a contact section. The name is "PRAKASH HAIR STYLE", phone is a placeholder, address is "Main Street, Your City", and there is no video section.

## Requested Changes (Diff)

### Add
- A new "Video Tutorials" section embedding YouTube haircut tutorial videos so visitors can learn by watching
- Nav link for the videos section

### Modify
- Site name: "PRAKASH HAIR STYLE" → "PRAKASH STYLE SHOP" (all occurrences: navbar, hero, footer, copyright)
- Phone number: placeholder → 9790238440
- Address: "Main Street, Your City" → "Gandhi Silai Road"

### Remove
- Nothing removed

## Implementation Plan
1. Replace all instances of "PRAKASH HAIR STYLE" with "PRAKASH STYLE SHOP"
2. Update phone number to 9790238440 and address to Gandhi Silai Road
3. Add a VideoSection component with 4 embedded YouTube haircut tutorial videos in a responsive grid
4. Add "Videos" nav link pointing to #videos
5. Render VideoSection between HowToSection and TipsSection
