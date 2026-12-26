export async function getGithubStars(): Promise<number> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/Naresh-Khatri/3d-portfolio",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return 0;
    const data = await res.json();
    return typeof data?.stargazers_count === "number"
      ? data.stargazers_count
      : 0;
  } catch {
    return 0;
  }
}
