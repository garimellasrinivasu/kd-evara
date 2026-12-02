# Downloads project images (and the Sri Nivasam brochure) into public\projects\<project>.
# Only use images you have permission to use. Files already downloaded are skipped.
$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $PSScriptRoot
$base = "https://sridevelopers.com/wp-content/uploads/2026/01/"
$all = [ordered]@{
  "praneeth-pranav-blooms" = @(
    @("hero.webp","imgi_4_praneethpranavblooms.webp"),
    @("intro-1.webp","imgi_5_blooms2.webp"),
    @("intro-2.webp","imgi_6_blooms_gym.webp"),
    @("floorplan-west.webp","imgi_7_westfacing.webp"),
    @("floorplan-east.webp","imgi_8_eastfacing.webp"),
    @("amenity-1.webp","image-5-e1768683255522.webp"),
    @("amenity-2.webp","image-5-1-e1768683268604.webp"),
    @("amenity-3.webp","image-5-2-e1768683194763.webp"),
    @("gallery-01.webp","srideveloper-15-scaled.webp"),
    @("gallery-02.webp","srideveloper-14-scaled.webp"),
    @("gallery-03.webp","srideveloper-18-scaled.webp"),
    @("gallery-04.webp","srideveloper-11-scaled.webp"),
    @("gallery-05.webp","srideveloper-76-scaled.webp"),
    @("gallery-06.webp","srideveloper-8-scaled.webp"),
    @("gallery-07.webp","srideveloper-78-scaled.webp"),
    @("gallery-08.webp","srideveloper-30-scaled.webp"),
    @("gallery-09.webp","srideveloper-35-scaled.webp"),
    @("gallery-10.webp","srideveloper-63-scaled.webp"),
    @("gallery-11.webp","srideveloper-66-scaled.webp"),
    @("gallery-12.webp","srideveloper-32-scaled.webp"),
    @("gallery-13.webp","srideveloper-87-scaled.webp"),
    @("gallery-14.webp","srideveloper-28-scaled.webp"),
    @("gallery-15.webp","srideveloper-45-scaled.webp"),
    @("gallery-16.webp","srideveloper-1-scaled.webp"),
    @("gallery-17.webp","srideveloper-94-scaled.webp"),
    @("gallery-18.webp","srideveloper-12-scaled.webp"),
    @("gallery-19.webp","srideveloper-43-scaled.webp"),
    @("gallery-20.webp","srideveloper-61-scaled.webp"),
    @("gallery-21.webp","srideveloper-6-scaled.webp"),
    @("gallery-22.webp","srideveloper-36-scaled.webp"),
    @("gallery-23.webp","srideveloper-19-scaled.webp"),
    @("gallery-24.webp","srideveloper-21-scaled.webp"),
    @("gallery-25.webp","srideveloper-23-scaled.webp"),
    @("gallery-26.webp","srideveloper-88-scaled.webp"),
    @("gallery-27.webp","srideveloper-48-scaled.webp")
  )
  "sri-ganapathy-sachchidhananda-ashram" = @(
    @("hero.webp","imgi_4_slide1.webp"),
    @("intro-1.webp","imgi_7_slide4.webp"),
    @("intro-2.webp","imgi_6_slide3.webp"),
    @("gallery-01.webp","imgi_4_slide1.webp"),
    @("gallery-02.webp","imgi_5_slide2.webp"),
    @("gallery-03.webp","imgi_6_slide3.webp"),
    @("gallery-04.webp","imgi_7_slide4.webp")
  )
  "abbkn-satram" = @(
    @("hero.webp","exterior.webp"),
    @("intro-1.webp","exterior2.webp"),
    @("intro-2.webp","exterior3.webp"),
    @("plan-01.webp","imgi_9_suiteroom.webp"),
    @("plan-02.webp","imgi_10_deluxeroom.webp"),
    @("plan-03.webp","imgi_11_standardroom.webp"),
    @("phase-1.webp","imgi_6_phase1.webp"),
    @("phase-2.webp","imgi_7_phase2.webp"),
    @("phase-3.webp","imgi_8_phase3.webp"),
    @("gallery-01.webp","interior9.webp"),
    @("gallery-02.webp","interior2.webp"),
    @("gallery-03.webp","exterior4.webp"),
    @("gallery-04.webp","interior7.webp"),
    @("gallery-05.webp","interior3.webp"),
    @("gallery-06.webp","interior5.webp"),
    @("gallery-07.webp","exterior.webp"),
    @("gallery-08.webp","interior1.webp"),
    @("gallery-09.webp","exterior5.webp"),
    @("gallery-10.webp","exterior3.webp"),
    @("gallery-11.webp","exterior2.webp"),
    @("gallery-12.webp","interior10.webp"),
    @("gallery-13.webp","interior4.webp"),
    @("gallery-14.webp","interior6.webp"),
    @("gallery-15.webp","interior8.webp"),
    @("gallery-16.webp","interior11.webp")
  )
  "sri-nivasam" = @(
    @("hero.webp","rectangle-3759.webp"),
    @("intro-1.webp","1_latest.webp"),
    @("intro-2.webp","2_last.webp"),
    @("amenity-1.webp","image-5-e1768683255522.webp"),
    @("amenity-2.webp","image-5-1-e1768683268604.webp"),
    @("amenity-3.webp","image-5-2-e1768683194763.webp"),
    @("amenity-4.webp","image-5-3-e1768683282736.webp"),
    @("amenity-5.webp","image-5-4-e1768683298743.webp"),
    @("plan-01.webp","image-4-4.webp"),
    @("plan-02.webp","image-4-5.webp"),
    @("plan-03.webp","image-4-6.webp"),
    @("plan-04.webp","2bhk-1200-west-25-31.webp"),
    @("plan-05.webp","2bhk-1258-east-12-13-14-15.webp"),
    @("plan-06.webp","3bhk-1258sqft-nw-westfacing-2-3-4-5.webp"),
    @("plan-07.webp","3bhk-1574sqft-ne-eastfacing-11.webp"),
    @("plan-08.webp","3bhk-1574sqft-ne-northfacing-7-8-9-10.webp"),
    @("plan-09.webp","3bhk-1574-west-6.webp"),
    @("plan-10.webp","3bhk-1702sqft-ne-eastfacing-16-18-20.webp"),
    @("plan-11.webp","3bhk-1702sqft-nw-westfacing-17-19.webp"),
    @("spot-01.webp","image-4.webp"),
    @("spot-02.webp","image-4-1.webp"),
    @("spot-03.webp","image-4-2.webp"),
    @("spot-04.webp","de73629bf463a0c73a9c4f84c56cd1500874f421.webp"),
    @("spot-05.webp","2bhk-1258-east-12-13-14-15-1.webp"),
    @("spot-06.webp","3bhk-1258sqft-nw-westfacing-2-3-4-5-2.webp"),
    @("spot-07.webp","3bhk-1574sqft-ne-eastfacing-11-1.webp"),
    @("spot-08.webp","3bhk-1574sqft-ne-northfacing-7-8-9-10-1.webp"),
    @("spot-09.webp","3bhk-1574-west-6-1.webp"),
    @("spot-10.webp","3bhk-1702sqft-ne-eastfacing-16-18-20-1.webp"),
    @("spot-11.webp","3bhk-1702sqft-nw-westfacing-1-17-19.webp"),
    @("gallery-01.webp","12-lounge-entrance-view.webp"),
    @("gallery-02.webp","01-elevation-north-east-view.webp"),
    @("gallery-03.webp","02-elevation-north-west-view.webp"),
    @("gallery-04.webp","03-elevation-night-view.webp"),
    @("gallery-05.webp","04-drone-or-aerial-view.webp"),
    @("gallery-06.webp","05-top-angle-aerial-view.webp"),
    @("gallery-07.webp","06-club-house-view.webp"),
    @("gallery-08.webp","07-entrance.webp"),
    @("gallery-09.webp","09-badminton-court.webp"),
    @("gallery-10.webp","10-cricket-nets.webp"),
    @("gallery-11.webp","11-jogging-track-or-walkway.webp"),
    @("gallery-12.webp","content-image-large-2.webp"),
    @("brochure.pdf","Sri_Nivasam_Brochure.pdf")
  )
}
$ok = 0; $fail = 0
foreach ($slug in $all.Keys) {
  $dir = Join-Path $root ("public\projects\" + $slug)
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  foreach ($pair in $all[$slug]) {
    $out = Join-Path $dir $pair[0]
    if (Test-Path $out) { $ok++; continue }
    try {
      Invoke-WebRequest -UseBasicParsing -Uri ($base + $pair[1]) -OutFile $out -UserAgent "Mozilla/5.0"
      $ok++
    } catch {
      $fail++; Write-Host ("Could not download " + $slug + "\" + $pair[0]) -ForegroundColor Yellow
    }
  }
}
Write-Host "Project files ready: $ok, failed: $fail" -ForegroundColor Green
