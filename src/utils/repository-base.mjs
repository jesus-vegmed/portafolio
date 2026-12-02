export function getRepositoryBase(repository) {
  const repositoryName = repository?.split("/").pop();
  const isUserOrOrganizationSite = repositoryName?.toLowerCase().endsWith(".github.io") ?? false;

  return repositoryName && !isUserOrOrganizationSite ? `/${repositoryName}/` : "/";
}
