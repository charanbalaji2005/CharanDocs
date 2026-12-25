var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// static/environment.js
var browser = window;
var real = browser.location;
var past = browser.history;
var encode = (path2) => [...new TextEncoder().encode(path2.replace(/^\//, ""))].map((byte) => {
  const char = String.fromCharCode(byte);
  return char === "/" ? "-" : /[A-Ya-z0-9]/.test(char) ? char : `Z${byte.toString(16).padStart(2, "0")}`;
}).join("");
var decode = (hash) => {
  const bytes = [];
  for (const [part] of hash.matchAll(/Z[0-9a-f]{2}|[^]/g)) {
    bytes.push(part.length === 3 ? parseInt(part.slice(1), 16) : part === "-" ? 47 : part.charCodeAt(0));
  }
  return `/${new TextDecoder().decode(new Uint8Array(bytes))}`;
};
var legacy = { path: (hash) => (
  /** @type {string | undefined} */
  void 0
) };
var current = new URL("/", real.origin === "null" ? "https://charandocs.invalid" : real.origin);
function sync() {
  const hash = real.hash.slice(1);
  current = new URL(legacy.path(hash) || decode(hash), current);
}
var leave = (url) => {
  current = new URL(url, current);
  past.replaceState(null, "", `#${encode(current.pathname + current.search + current.hash)}`);
  real.reload();
};
var location2 = {
  get href() {
    return current.href;
  },
  set href(url) {
    leave(url);
  },
  get origin() {
    return current.origin;
  },
  get protocol() {
    return current.protocol;
  },
  get host() {
    return current.host;
  },
  get hostname() {
    return current.hostname;
  },
  get port() {
    return current.port;
  },
  get pathname() {
    return current.pathname;
  },
  get search() {
    return current.search;
  },
  get hash() {
    return current.hash;
  },
  assign: leave,
  replace: leave,
  reload: () => real.reload(),
  toString: () => current.href
};
var write = (method) => (state, _title, path2) => {
  current = new URL(path2, current);
  const address = encode(current.pathname + current.search + current.hash);
  past[method](state, "", address ? `#${address}` : real.pathname + real.search);
};
var history2 = {
  get state() {
    return past.state;
  },
  get length() {
    return past.length;
  },
  get scrollRestoration() {
    return past.scrollRestoration;
  },
  set scrollRestoration(value2) {
    past.scrollRestoration = value2;
  },
  pushState: write("pushState"),
  replaceState: write("replaceState"),
  back: () => past.back(),
  forward: () => past.forward(),
  go: (steps) => past.go(steps)
};
addEventListener("popstate", sync, true);

// docs:docs
var docs_default = [{ name: "Bash", slug: "bash", type: "bash", links: { home: "https://www.gnu.org/software/bash/", code: "http://git.savannah.gnu.org/cgit/bash.git" }, release: "5.2", mtime: 1798195605, db_size: 886707, attribution: "Copyright &copy; 2000, 2001, 2002, 2007, 2008 Free Software Foundation, Inc.<br>\n      Licensed under the GNU Free Documentation License.", alias: null }, { name: "C", slug: "c", type: "cppref", release: "2025-02-09", mtime: 1798196162, db_size: 4914901, attribution: "&copy; cppreference.com<br>\n      Licensed under the Creative Commons Attribution-ShareAlike Unported License v3.0.", alias: null }, { name: "C++", slug: "cpp", type: "cppref", release: "2025-02-09", mtime: 1798196424, db_size: 42851118, attribution: "&copy; cppreference.com<br>\n      Licensed under the Creative Commons Attribution-ShareAlike Unported License v3.0.", alias: "c++" }, { name: "CMake", slug: "cmake~3.28", type: "sphinx_simple", links: { home: "https://cmake.org/", code: "https://gitlab.kitware.com/cmake/cmake" }, release: "3.28.3", mtime: 1798202229, db_size: 6083239, attribution: "&copy; 2000&ndash;2026 Kitware, Inc. and Contributors<br>\n      Licensed under the BSD 3-clause License.", version: "3.28", alias: "cm" }, { name: "CSS", slug: "css", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/CSS", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798202123, db_size: 10820390, attribution: "&copy; 2005&ndash;2026 MDN contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v2.5 or later.", alias: null }, { name: "Django", slug: "django~4.2", type: "sphinx", links: { home: "https://www.djangoproject.com/", code: "https://github.com/django/django" }, version: "4.2", release: "4.2.11", mtime: 1798201394, db_size: 6630277, attribution: "&copy; Django Software Foundation and individual contributors<br>\n      Licensed under the BSD License.", alias: null }, { name: "Docker", slug: "docker", type: "simple", links: { home: "https://docker.com/", code: "https://github.com/docker/cli" }, release: "CLI, Dec 2026", mtime: 1798202142, db_size: 1126352, attribution: "&copy; 2019 Docker, Inc.<br>\n      Licensed under the Apache License, Version 2.0.<br>\n      Docker and the Docker logo are trademarks or registered trademarks of Docker, Inc. in the United States and/or other countries.<br>\n      Docker, Inc. and other parties may also have trademark rights in other terms used herein.", alias: null }, { name: "Express", slug: "express", type: "express", links: { home: "https://expressjs.com", code: "https://github.com/expressjs/expressjs.com" }, release: "5.x (Dec 2026)", mtime: 1798202135, db_size: 525566, attribution: "&copy; 2017&ndash;2026 StrongLoop, IBM, and other expressjs.com contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v3.0.", alias: null }, { name: "FastAPI", slug: "fastapi", type: "fastapi", links: { home: "https://fastapi.tiangolo.com/", code: "https://github.com/fastapi/fastapi" }, release: "Dec 2026", mtime: 1798202134, db_size: 1264595, attribution: "&copy; 2018 Sebastián Ramírez<br>\n      Licensed under the MIT License.", alias: null }, { name: "Flask", slug: "flask~3.0", type: "sphinx", links: { home: "https://palletsprojects.com/p/flask/", code: "https://github.com/pallets/flask" }, version: "3.0", release: "3.0.2", mtime: 1798201396, db_size: 1193652, attribution: "&copy; 2010 Pallets<br>\n      Licensed under the BSD 3-clause License.", alias: null }, { name: "Git", slug: "git", type: "git", links: { home: "https://git-scm.com/", code: "https://github.com/git/git" }, release: "2.43.0", mtime: 1798202147, db_size: 3891646, attribution: "&copy; 2005&ndash;2026 Linus Torvalds and others<br>\n      Licensed under the GNU General Public License version 2.", alias: null }, { name: "Go", slug: "go", type: "go", links: { home: "https://golang.org/", code: "https://go.googlesource.com/go" }, release: "1.27.5", mtime: 1798195926, db_size: 4744507, attribution: "&copy; Google, Inc.<br>\n      Licensed under the Creative Commons Attribution License 3.0.", alias: null }, { name: "HTML", slug: "html", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/HTML", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798202111, db_size: 2663537, attribution: "&copy; 2005&ndash;2026 MDN contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v2.5 or later.", alias: null }, { name: "HTTP", slug: "http", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/HTTP", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798202126, db_size: 2033996, attribution: '© 2005–2026 MDN contributors.<br>Licensed under the <a href="https://creativecommons.org/licenses/by-sa/2.5/">Creative Commons Attribution-ShareAlike License v2.5 or later</a>.', alias: null }, { name: "JavaScript", slug: "javascript", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798196683, db_size: 8054220, attribution: "&copy; 2005&ndash;2026 MDN contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v2.5 or later.", alias: "js" }, { name: "Jinja", slug: "jinja~3.1", type: "sphinx", links: { home: "https://palletsprojects.com/p/jinja/", code: "https://github.com/pallets/jinja" }, version: "3.1", release: "3.1.2", mtime: 1798201397, db_size: 522724, attribution: "&copy; 2007&ndash;2021 Pallets<br>\n      Licensed under the BSD 3-clause License.", alias: null }, { name: "Kotlin", slug: "kotlin~2", type: "kotlin", links: { home: "https://kotlinlang.org", code: "https://github.com/JetBrains/kotlin" }, release: "2.5.0", mtime: 1798202102, db_size: 7467866, attribution: "&copy; 2010&ndash;2026 JetBrains s.r.o. and Kotlin Programming Language contributors<br>\n      Licensed under the Apache License, Version 2.0.", version: "2", alias: null }, { name: "Kubernetes", slug: "kubernetes", type: "kubernetes", links: { home: "https://kubernetes.io/", code: "https://github.com/kubernetes/kubernetes" }, release: "Dec 2026", mtime: 1798202159, db_size: 15772223, attribution: "&copy; 2026 The Kubernetes Authors | Documentation Distributed under CC BY 4.0 <br>\n      Copyright &copy; 2026 The Linux Foundation ®. All rights reserved.", alias: "k8s" }, { name: "Learn", slug: "learn", type: "learn", links: { home: "https://github.com/charanbalaji2005/charandocs", code: "https://github.com/charanbalaji2005/charandocs/tree/main/content/learn" }, local: true, digest: "e7929d3e5b22314b", mtime: 1798202307, db_size: 1637448, attribution: "&copy; 2026 charanbalaji2005<br>Licensed under the Mozilla Public License v2.0.", alias: null, lessons: ["ansible/basics", "bash/basics", "bash/keywords", "c/basics", "c/keywords", "c/pointers-and-memory", "c/strings-and-files", "cloud/aws", "cloud/azure", "cloud/google-cloud", "comparisons/ai-vs-ml-vs-deep-learning", "comparisons/array-vs-linked-list", "comparisons/cpu-vs-gpu", "comparisons/docker-run-vs-exec", "comparisons/git-merge-vs-rebase", "comparisons/image-vs-container", "comparisons/jenkins-vs-github-actions", "comparisons/kubernetes-node-vs-pod", "comparisons/list-vs-tuple", "comparisons/map-vs-unordered-map", "comparisons/process-vs-thread", "comparisons/regression-vs-classification", "comparisons/rest-vs-graphql", "comparisons/sql-vs-nosql", "comparisons/tcp-vs-udp", "comparisons/training-vs-inference", "cpp/basics", "cpp/classes-and-raii", "cpp/keywords", "cpp/pointers", "cpp/stl-algorithms", "cpp/strings-and-containers", "cpp/vectors", "cs/authentication", "cs/caching", "cs/compilers", "cs/computer-architecture", "cs/deadlock", "cs/debugging", "cs/distributed-systems", "cs/dns", "cs/http", "cs/load-balancing", "cs/memory-management", "cs/message-queues", "cs/microservices", "cs/networks", "cs/normalization", "cs/oop", "cs/operating-systems", "cs/process-and-memory", "cs/rest-api", "cs/software-engineering", "cs/system-design", "cs/transactions", "cs/websockets", "docker/commands", "docker/compose", "docker/exec", "docker/images-and-dockerfile", "docker/run", "dsa/arrays", "dsa/backtracking", "dsa/big-o", "dsa/binary-search-tree", "dsa/binary-search", "dsa/binary-trees", "dsa/bit-manipulation", "dsa/dynamic-programming", "dsa/graph-traversal", "dsa/greedy", "dsa/hash-map", "dsa/hash-set", "dsa/heap", "dsa/linked-list", "dsa/merge-sort", "dsa/prefix-sums", "dsa/quicksort", "dsa/recursion", "dsa/shortest-paths", "dsa/simple-sorting", "dsa/sliding-window", "dsa/stack-and-queue", "dsa/strings", "dsa/trie", "dsa/two-pointers", "dsa/union-find-topological-sort", "errors/cpp-undefined-reference", "errors/cuda-out-of-memory", "errors/db-too-many-connections", "errors/disk-full", "errors/docker-daemon", "errors/docker-port-allocated", "errors/git-push-rejected", "errors/java-common", "errors/java-nullpointerexception", "errors/js-cors", "errors/js-undefined-property", "errors/k8s-crashloopbackoff", "errors/k8s-imagepullbackoff", "errors/npm-eresolve", "errors/permission-denied", "errors/python-indentationerror", "errors/python-keyerror", "errors/python-modulenotfound", "errors/python-typeerror", "errors/pytorch-shape-mismatch", "errors/react-rerenders", "errors/segmentation-fault", "errors/ssh-publickey", "git/basics", "git/branches", "github-actions/workflows", "github/pull-requests", "go/basics", "go/keywords", "go/standard-library", "go/structs-and-concurrency", "java/basics", "java/collections", "java/exceptions-and-files", "java/keywords", "java/oop", "java/strings-and-numbers", "javascript/arrays-and-objects", "javascript/async-await", "javascript/basics", "javascript/built-in-methods", "javascript/closures", "javascript/dom", "javascript/keywords", "jenkins/pipelines", "kafka/basics", "kotlin/basics", "kotlin/keywords", "kubernetes/deployment", "kubernetes/helm", "kubernetes/kubectl", "kubernetes/pod", "kubernetes/service", "linux/commands", "linux/finding-text", "linux/permissions", "ml/classification-metrics", "ml/cnn", "ml/cuda", "ml/data-preprocessing", "ml/decision-trees", "ml/deployment", "ml/embeddings", "ml/fine-tuning", "ml/gradient-descent", "ml/huggingface", "ml/k-means", "ml/langchain", "ml/linear-algebra", "ml/linear-regression", "ml/llm", "ml/logistic-regression", "ml/matplotlib", "ml/mlops", "ml/neural-networks", "ml/numpy", "ml/pandas", "ml/pca", "ml/probability", "ml/pytorch", "ml/quantization", "ml/rag", "ml/rnn-lstm", "ml/scikit-learn", "ml/statistics", "ml/svm-knn", "ml/tensorflow", "ml/tokenization", "ml/train-test-overfitting", "ml/transformers", "mlops/airflow", "mlops/dvc", "mlops/kubeflow", "mlops/mlflow", "mlops/sagemaker", "monitoring/grafana", "monitoring/prometheus", "nginx/reverse-proxy", "php/basics", "php/keywords", "python/built-in-functions", "python/classes", "python/concurrency", "python/conditions-and-operators", "python/debugging-and-testing", "python/decorators", "python/dictionaries", "python/exceptions", "python/file-handling", "python/functions", "python/generators", "python/keywords", "python/list-comprehensions", "python/lists", "python/loops", "python/modules", "python/standard-library", "python/strings", "python/variables-and-types", "python/virtual-environments", "ruby/basics", "ruby/keywords", "rust/basics", "rust/collections-and-files", "rust/keywords", "rust/ownership", "sql/basics", "sql/designing-tables", "sql/indexes", "sql/joins", "sql/keywords-and-functions", "sql/window-functions", "swift/basics", "swift/keywords", "terraform/basics", "typescript/advanced-types", "typescript/basics", "web/css", "web/django", "web/express", "web/fastapi", "web/flask", "web/html", "web/mongodb", "web/mysql", "web/nextjs", "web/nodejs", "web/postgresql", "web/prisma", "web/react", "web/redis", "web/socketio", "web/sqlite"] }, { name: "Matplotlib", slug: "matplotlib", type: "sphinx", links: { home: "https://matplotlib.org/", code: "https://github.com/matplotlib/matplotlib" }, release: "3.11.2", mtime: 1798202254, db_size: 1753207, attribution: "&copy; 2012&ndash;2026 Matplotlib Development Team. All rights reserved.<br>\n      Licensed under the Matplotlib License Agreement.", alias: "mpl" }, { name: "Next.js", slug: "nextjs", type: "simple", links: { home: "https://nextjs.org", code: "https://github.com/vercel/next.js" }, release: "Dec 2026", mtime: 1798202133, db_size: 5150821, attribution: "&copy; 2024 Vercel, Inc.<br>\n          Licensed under the MIT License.", alias: null }, { name: "Node.js", slug: "node", type: "node", links: { home: "https://nodejs.org/", code: "https://github.com/nodejs/node" }, release: "Dec 2026", mtime: 1798202141, db_size: 5643963, attribution: "&copy; Joyent, Inc. and other Node contributors<br>\n      Licensed under the MIT License.<br>\n      Node.js is a trademark of Joyent, Inc. and is used with its permission.<br>\n      We are not endorsed by or affiliated with Joyent.", alias: null }, { name: "NumPy", slug: "numpy~2.5", type: "sphinx", links: { home: "https://numpy.org/", code: "https://github.com/numpy/numpy" }, release: "2.5.5", mtime: 1798202237, db_size: 2750606, attribution: "&copy; 2005&ndash;2026 NumPy Developers<br>\n      Licensed under the 3-clause BSD License.", version: "2.5", alias: "np" }, { name: "OpenJDK", slug: "openjdk~21", type: "openjdk", links: { home: "https://openjdk.java.net/", code: "https://github.com/openjdk/jdk" }, version: "21", release: "21", mtime: 1798195919, db_size: 36070548, attribution: "&copy; 1993, 2025, Oracle and/or its affiliates. All rights reserved.<br>\n      Documentation extracted from Debian's OpenJDK Development Kit package.<br>\n      Licensed under the GNU General Public License, version 2, with the Classpath Exception.<br>\n      Various third party code in OpenJDK is licensed under different licenses (see Debian package).<br>\n      Java and OpenJDK are trademarks or registered trademarks of Oracle and/or its affiliates.", alias: "java" }, { name: "pandas", slug: "pandas~3", type: "sphinx", links: { home: "https://pandas.pydata.org/", code: "https://github.com/pandas-dev/pandas" }, release: "3.1.2", mtime: 1798202249, db_size: 3933832, attribution: "&copy; 2008&ndash;2011, AQR Capital Management, LLC, Lambda Foundry, Inc. and PyData Development Team<br>\n      &copy; 2011&ndash;2025, Open source contributors<br>\n      Licensed under the 3-clause BSD License.", version: "3", alias: "pd" }, { name: "PHP", slug: "php", type: "php", links: { home: "https://www.php.net/", code: "https://git.php.net/?p=php-src.git;a=summary" }, release: "8.3", mtime: 1798197574, db_size: 14631430, attribution: "&copy; 1997&ndash;2026 The PHP Documentation Group<br>\n      Licensed under the Creative Commons Attribution License v3.0 or later.", alias: null }, { name: "PostgreSQL", slug: "postgresql~16", type: "postgres", links: { home: "https://www.postgresql.org/", code: "https://git.postgresql.org/gitweb/?p=postgresql.git" }, version: "16", release: "16.16", mtime: 1798198062, db_size: 9554332, attribution: "&copy; 1996&ndash;2026 The PostgreSQL Global Development Group<br>\n      Licensed under the PostgreSQL License.", alias: "pg" }, { name: "pytest", slug: "pytest", type: "sphinx", links: { home: "https://docs.pytest.org/", code: "https://github.com/pytest-dev/pytest" }, release: "7.4.4", mtime: 1798202149, db_size: 1146599, attribution: "&copy; 2015&ndash;2026 Holger Krekel and pytest-dev team<br>\n      Licensed under the MIT License.", alias: null }, { name: "Python", slug: "python~3.12", type: "python", links: { home: "https://www.python.org/", code: "https://github.com/python/cpython" }, version: "3.12", release: "3.12.9", mtime: 1798151852, db_size: 17689463, attribution: "&copy; 2001 Python Software Foundation<br>\n      Licensed under the PSF License.", alias: "py" }, { name: "PyTorch", slug: "pytorch~2.14", type: "sphinx", links: { home: "https://pytorch.org/", code: "https://github.com/pytorch/pytorch" }, release: "2.14.1", mtime: 1798202265, db_size: 3095858, attribution: '&copy; 2026, PyTorch Contributors<br>\n    PyTorch has a BSD-style license, as found in the <a href="https://github.com/pytorch/pytorch/blob/main/LICENSE">LICENSE</a> file.', version: "2.14", alias: null }, { name: "React", slug: "react", type: "react", links: { home: "https://react.dev", code: "https://github.com/reactjs/react.dev" }, release: "19 (Dec 2026)", mtime: 1798202130, db_size: 3680413, attribution: "&copy; 2013&ndash;present Facebook Inc.<br>\n      Licensed under the Creative Commons Attribution 4.0 International Public License.", alias: null }, { name: "Redis", slug: "redis", type: "redis", links: { home: "https://redis.io/", code: "https://github.com/redis/redis" }, release: "7.2", mtime: 1798202142, db_size: 737085, attribution: "&copy; 2006&ndash;2026 Redis Ltd.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License 4.0.", alias: null }, { name: "Requests", slug: "requests", type: "sphinx", links: { home: "https://requests.readthedocs.io/", code: "https://github.com/psf/requests" }, release: "2.31.0", mtime: 1798202147, db_size: 163788, attribution: "&copy; 2011-2026 Kenneth Reitz and other contributors<br>\n      Licensed under the Apache license.", alias: null }, { name: "Ruby", slug: "ruby~4.0", type: "rdoc", links: { home: "https://www.ruby-lang.org/", code: "https://github.com/ruby/ruby" }, version: "4.0", release: "4.0.10", mtime: 1798197530, db_size: 9525355, attribution: "Ruby Core &copy; 1993&ndash;2025 Yukihiro Matsumoto<br>\n      Licensed under the Ruby License.<br>\n      Ruby Standard Library &copy; contributors<br>\n      Licensed under their own licenses.", alias: "rb" }, { name: "Rust", slug: "rust", type: "rust", links: { home: "https://www.rust-lang.org/", code: "https://github.com/rust-lang/rust" }, release: "1.97.1", mtime: 1798197913, db_size: 70881220, attribution: "&copy; 2010 The Rust Project Developers<br>\n      Licensed under the Apache License, Version 2.0 or the MIT license, at your option.", alias: "rs" }, { name: "scikit-learn", slug: "scikit_learn", type: "sphinx", links: { home: "https://scikit-learn.org/", code: "https://github.com/scikit-learn/scikit-learn" }, release: "1.4.1", mtime: 1798202216, db_size: 8397436, attribution: "&copy; 2007&ndash;2026 The scikit-learn developers<br>\n      Licensed under the 3-clause BSD License.", alias: null }, { name: "SQLite", slug: "sqlite", type: "sqlite", links: { home: "https://sqlite.org/", code: "https://www.sqlite.org/src/" }, release: "3.45.1", mtime: 1798195657, db_size: 12778625, attribution: "SQLite is in the Public Domain.", alias: null }, { name: "SVG", slug: "svg", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/SVG", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798202128, db_size: 1539740, attribution: "&copy; 2005&ndash;2026 MDN contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v2.5 or later.", alias: null }, { name: "Swift", slug: "swift", type: "swift", links: { home: "https://www.swift.org", code: "https://github.com/swiftlang/swift" }, release: "Dec 2026", mtime: 1798202106, db_size: 4496396, attribution: "&copy; 2014&ndash;2026 Apple Inc. and the Swift project authors<br>Licensed under the Apache License v2.0 with Runtime Library Exception.", alias: null }, { name: "TensorFlow", slug: "tensorflow", type: "tensorflow", links: { home: "https://www.tensorflow.org/", code: "https://github.com/tensorflow/tensorflow" }, release: "2.21.0", mtime: 1798202271, db_size: 4288280, attribution: "&copy; 2022 The TensorFlow Authors. All rights reserved.<br>\n      Licensed under the Creative Commons Attribution License 4.0.<br>\n      Code samples licensed under the Apache 2.0 License.", alias: "tf" }, { name: "TypeScript", slug: "typescript", type: "typescript", links: { home: "https://www.typescriptlang.org", code: "https://github.com/microsoft/TypeScript-Website" }, release: "6.0", mtime: 1798202108, db_size: 2302799, attribution: "&copy; 2012-2026 Microsoft<br>\n      Licensed under the Apache License, Version 2.0.", alias: "ts" }, { name: "DOM", slug: "dom", type: "mdn", links: { home: "https://developer.mozilla.org/en-US/docs/Web/API", code: "https://github.com/mdn/content" }, release: "Dec 2026", mtime: 1798202198, db_size: 28914951, attribution: "&copy; 2005&ndash;2026 MDN contributors.<br>\n      Licensed under the Creative Commons Attribution-ShareAlike License v2.5 or later.", alias: null }];

// static/address.js
var lessons = docs_default.find((doc) => doc.slug === "learn").lessons;
var byOldName = new Map(lessons.map((path2) => [path2.replace("/", "-"), path2]));
var slugs = docs_default.map((doc) => doc.slug);
var OLD = { python: "python~3.12", java: "openjdk~21", kotlin: "kotlin~2", ruby: "ruby~4.0", sql: "postgresql~16" };
legacy.path = (hash) => {
  if (hash === "home") return "/";
  if (byOldName.has(hash)) return `/learn/${byOldName.get(hash)}`;
  const [, slug] = /^docs-([a-z]+)$/.exec(hash) || /^([a-z]+)--/.exec(hash) || [];
  if (slug && slugs.includes(OLD[slug] || slug)) return `/${OLD[slug] || slug}/`;
  return void 0;
};
sync();
try {
  const old = JSON.parse(localStorage.getItem("charandocs") || "null");
  if (old && !localStorage.getItem("notebook")) {
    const at = Date.now();
    const page2 = (path2) => ({ path: `/learn/${path2}`, title: old.titles?.[path2] || path2.split("/")[1].replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()), doc: "Learn", at });
    const known = (list) => (list || []).filter((path2) => lessons.includes(path2)).map((path2) => [`/learn/${path2}`, page2(path2)]);
    localStorage.setItem("notebook", JSON.stringify({
      version: 1,
      bookmarks: Object.fromEntries(known(old.marks)),
      notes: Object.fromEntries(known(Object.keys(old.notes || {})).map(([path2, ref]) => [path2, { ...ref, text: old.notes[path2.slice(7)] }])),
      progress: Object.fromEntries(known(old.done).map(([path2, ref]) => [path2, { ...ref, status: "understood" }])),
      snippets: [],
      recent: [],
      searches: []
    }));
  }
} catch {
}

// tmp/static/config.js
var config = { db_filename: "db.json", default_docs: ["learn", "css", "dom", "html", "http", "javascript"], docs_aliases: { angular: "ng", "angular.js": "ng", backbone: "bb", cmake: "cm", cpp: "c++", coffeescript: "cs", crystal: "cr", elixir: "ex", javascript: "js", julia: "jl", jquery: "$", knockout: "ko", kubernetes: "k8s", less: "ls", lodash: "_", love: "löve", marionette: "mn", markdown: "md", matplotlib: "mpl", modernizr: "mdr", moment: "mt", openjdk: "java", nginx: "ngx", numpy: "np", pandas: "pd", postgresql: "pg", python: "py", rails: "ror", ruby: "rb", rust: "rs", sass: "scss", tensorflow: "tf", typescript: "ts", "underscore.js": "_" }, docs_origin: "/docs", env: "production", history_cache_size: 10, index_filename: "index.json", max_results: 50, app_name: "CharanDocs", production_host: "", repo_url: "https://github.com/charanbalaji2005/charandocs", github_url: "https://github.com/charanbalaji2005", google_analytics_id: "", gauges_id: "", search_param: "q", sentry_dsn: "", version: 1798205249, release: "Fri, 25 Dec 2026 13:27:29 GMT", mathml_stylesheet: "/mathml.css", favicon_spritesheet: "/assets/sprites/docs-afa8699a549795d63f2394caa7f6b9d3dc32305afa45db59fa7896d5850f2335.webp", service_worker_path: "/service-worker.js", service_worker_enabled: true };

// config:config
Object.assign(config, { "default_docs": ["bash", "c", "cpp", "cmake~3.28", "css", "django~4.2", "docker", "express", "fastapi", "flask~3.0", "git", "go", "html", "http", "javascript", "jinja~3.1", "kotlin~2", "kubernetes", "learn", "matplotlib", "nextjs", "node", "numpy~2.5", "openjdk~21", "pandas~3", "php", "postgresql~16", "pytest", "python~3.12", "pytorch~2.14", "react", "redis", "requests", "ruby~4.0", "rust", "scikit_learn", "sqlite", "svg", "swift", "tensorflow", "typescript", "dom"], "docs_origin": "/docs", "env": "static", "service_worker_enabled": false, "favicon_spritesheet": "assets/sprites/docs.webp" });

// static/ajax.js
var root = new URL("./", document.baseURI);
var starts;
var files = /* @__PURE__ */ new Map();
async function get(path2, signal, tell) {
  const response = await fetch(new URL(path2, root), { signal });
  if (!response.ok) throw new Error(`${path2}: ${response.status}`);
  if (!tell || !response.body) return unpack(await response.json());
  const parts = [];
  for (const reader = response.body.getReader(); ; ) {
    const { done, value: value2 } = await reader.read();
    if (done) break;
    parts.push(value2);
    tell(value2.length);
  }
  return unpack(JSON.parse(await new Blob(parts).text()));
}
async function unpack(data) {
  if (typeof data?.gzip !== "string") return data;
  const text = atob(data.gzip);
  const bytes = new Uint8Array(text.length);
  for (let i2 = 0; i2 < text.length; i2++) bytes[i2] = text.charCodeAt(i2);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
}
var folder = (slug) => slug.replace("~", "-");
var listing = () => starts ||= get("docs/files.json").catch((error2) => {
  starts = void 0;
  throw error2;
});
function file(slug, number) {
  const key = `${slug}/${number}`;
  if (!files.has(key)) {
    files.set(key, get(`docs/${folder(slug)}/${number}.json`).then((rows) => new Map(rows)).catch((error2) => {
      files.delete(key);
      throw error2;
    }));
    if (files.size > 5) files.delete(files.keys().next().value);
  }
  return files.get(key);
}
async function read(url, signal, progress) {
  const [, slug, rest] = /^\/docs\/([^/]+)\/([^?]*)/.exec(url) || [];
  if (!slug) throw new Error(`Not available here: ${url}`);
  if (rest === "index.json") return get(`docs/${folder(slug)}/index.json`, signal);
  const first = (await listing())[slug];
  if (!first) throw new Error(`Unknown documentation: ${slug}`);
  if (rest === "db.json") {
    const pages = {};
    for (let i2 = 0; i2 < first.length; i2++) {
      Object.assign(pages, Object.fromEntries(await get(`docs/${folder(slug)}/${i2}.json`, signal)));
      progress?.({ lengthComputable: true, loaded: i2 + 1, total: first.length });
    }
    return pages;
  }
  const path2 = decodeURIComponent(rest.replace(/\.html$/, ""));
  let number = 0;
  while (number + 1 < first.length && first[number + 1] <= path2) number++;
  const html = (await file(slug, number)).get(path2);
  if (html === void 0) throw new Error(`Page not found: ${slug}/${path2}`);
  return html;
}
function ajax(options) {
  const controller = new AbortController();
  read(
    options.url,
    controller.signal,
    /** @type {any} */
    options.progress
  ).then(
    (result) => {
      if (!controller.signal.aborted) options.success?.call(options.context, result, null, options);
    },
    (error2) => {
      if (controller.signal.aborted) return;
      console.warn(error2);
      options.error?.call(options.context, "error", null, options);
    }
  );
  return { abort: () => controller.abort() };
}
ajax.defaults = { async: true, dataType: "json", timeout: 30, type: "GET" };

// assets/javascripts/lib/util.js
var smoothDistance;
var smoothDuration;
var smoothEnd;
var smoothStart;
var $ = (
  /** @type {DollarQuery & DollarHelpers} */
  /** @type {DollarQuery} */
  (function(selector, el) {
    if (el == null) {
      el = document;
    }
    try {
      return el.querySelector(selector);
    } catch (error2) {
    }
  })
);
var $$ = function(selector, el) {
  if (el == null) {
    el = document;
  }
  try {
    return el.querySelectorAll(selector);
  } catch (error2) {
  }
};
$.id = (id) => document.getElementById(id);
$.hasChild = function(parent, el) {
  if (!parent) {
    return;
  }
  while (el) {
    if (el === parent) {
      return true;
    }
    if (el === document.body) {
      return;
    }
    el = el.parentNode;
  }
};
$.closestLink = function(el, parent) {
  if (parent == null) {
    parent = document.body;
  }
  while (el) {
    if (
      /** @type {Element} */
      el.tagName === "A"
    ) {
      return (
        /** @type {HTMLAnchorElement} */
        el
      );
    }
    if (el === parent) {
      return;
    }
    el = el.parentNode;
  }
};
$.on = function(el, event, callback, useCapture) {
  if (useCapture == null) {
    useCapture = false;
  }
  if (event.includes(" ")) {
    for (var name of event.split(" ")) {
      $.on(el, name, callback);
    }
  } else {
    el.addEventListener(event, callback, useCapture);
  }
};
$.off = function(el, event, callback, useCapture) {
  if (useCapture == null) {
    useCapture = false;
  }
  if (event.includes(" ")) {
    for (var name of event.split(" ")) {
      $.off(el, name, callback);
    }
  } else {
    el.removeEventListener(event, callback, useCapture);
  }
};
$.trigger = function(el, type, canBubble, cancelable) {
  const event = new Event(type, {
    bubbles: canBubble ?? true,
    cancelable: cancelable ?? true
  });
  el.dispatchEvent(event);
};
$.click = function(el) {
  const event = new MouseEvent("click", {
    bubbles: true,
    cancelable: true
  });
  el.dispatchEvent(event);
};
$.stopEvent = function(event) {
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
};
$.eventTarget = function(event) {
  const target = (
    /** @type {HTMLElement & { correspondingUseElement?: HTMLElement }} */
    event.target
  );
  return target.correspondingUseElement || target;
};
var buildFragment = function(value2) {
  const fragment = document.createDocumentFragment();
  if ($.isCollection(value2)) {
    for (var child of $.makeArray(
      /** @type {ArrayLike<Node>} */
      value2
    )) {
      fragment.appendChild(child);
    }
  } else {
    /** @type {unknown} */
    fragment.innerHTML = value2;
  }
  return fragment;
};
$.append = function(el, value2) {
  if (typeof value2 === "string") {
    el.insertAdjacentHTML("beforeend", value2);
  } else {
    if ($.isCollection(value2)) {
      value2 = buildFragment(value2);
    }
    el.appendChild(
      /** @type {Node} */
      value2
    );
  }
};
$.prepend = function(el, value2) {
  if (!el.firstChild) {
    $.append(el, value2);
  } else if (typeof value2 === "string") {
    el.insertAdjacentHTML("afterbegin", value2);
  } else {
    if ($.isCollection(value2)) {
      value2 = buildFragment(value2);
    }
    el.insertBefore(
      /** @type {Node} */
      value2,
      el.firstChild
    );
  }
};
$.before = function(el, value2) {
  if (typeof value2 === "string" || $.isCollection(value2)) {
    value2 = buildFragment(value2);
  }
  el.parentNode.insertBefore(
    /** @type {Node} */
    value2,
    el
  );
};
$.after = function(el, value2) {
  if (typeof value2 === "string" || $.isCollection(value2)) {
    value2 = buildFragment(value2);
  }
  if (el.nextSibling) {
    el.parentNode.insertBefore(
      /** @type {Node} */
      value2,
      el.nextSibling
    );
  } else {
    el.parentNode.appendChild(
      /** @type {Node} */
      value2
    );
  }
};
$.remove = function(value2) {
  if ($.isCollection(value2)) {
    for (var el of $.makeArray(
      /** @type {ArrayLike<Node>} */
      value2
    )) {
      if (el.parentNode != null) {
        el.parentNode.removeChild(el);
      }
    }
  } else {
    const node = (
      /** @type {Node} */
      value2
    );
    if (node.parentNode != null) {
      node.parentNode.removeChild(node);
    }
  }
};
$.empty = function(el) {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
};
$.batchUpdate = function(el, fn) {
  const parent = el.parentNode;
  const sibling = el.nextSibling;
  parent.removeChild(el);
  fn(el);
  if (sibling) {
    parent.insertBefore(el, sibling);
  } else {
    parent.appendChild(el);
  }
};
$.rect = (el) => el.getBoundingClientRect();
$.offset = function(el, container) {
  if (container == null) {
    container = document.body;
  }
  let top = 0;
  let left = 0;
  while (el && el !== container) {
    top += el.offsetTop;
    left += el.offsetLeft;
    el = /** @type {HTMLElement} */
    el.offsetParent;
  }
  return {
    top,
    left
  };
};
$.scrollParent = function(el) {
  while ((el = el.parentNode) && el.nodeType === 1) {
    const element = (
      /** @type {HTMLElement} */
      el
    );
    if (element.scrollTop > 0) {
      break;
    }
    if (["auto", "scroll"].includes(getComputedStyle(element)?.overflowY ?? "")) {
      break;
    }
  }
  return (
    /** @type {HTMLElement} */
    el
  );
};
$.scrollTo = function(el, parent, position, options) {
  if (position == null) {
    position = "center";
  }
  if (options == null) {
    options = {};
  }
  if (!el) {
    return;
  }
  if (parent == null) {
    parent = $.scrollParent(el);
  }
  if (!parent) {
    return;
  }
  const parentHeight = parent.clientHeight;
  const parentScrollHeight = parent.scrollHeight;
  if (!(parentScrollHeight > parentHeight)) {
    return;
  }
  const { top } = $.offset(el, parent);
  const { offsetTop } = (
    /** @type {HTMLElement} */
    parent.firstElementChild
  );
  switch (position) {
    case "top":
      parent.scrollTop = top - offsetTop - (options.margin || 0);
      break;
    case "center":
      parent.scrollTop = top - Math.round(parentHeight / 2 - el.offsetHeight / 2);
      break;
    case "continuous":
      var { scrollTop } = parent;
      var height = el.offsetHeight;
      var lastChild = (
        /** @type {HTMLElement} */
        parent.lastElementChild
      );
      var lastElementOffset = lastChild.offsetTop + lastChild.offsetHeight;
      var offsetBottom = lastElementOffset > 0 ? parentScrollHeight - lastElementOffset : 0;
      if (top - offsetTop <= scrollTop + height * (options.topGap || 1)) {
        parent.scrollTop = top - offsetTop - height * (options.topGap || 1);
      } else if (top + offsetBottom >= scrollTop + parentHeight - height * ((options.bottomGap || 1) + 1)) {
        parent.scrollTop = top + offsetBottom - parentHeight + height * ((options.bottomGap || 1) + 1);
      }
      break;
  }
};
$.scrollToWithImageLock = function(el, parent, ...args) {
  if (parent == null) {
    parent = $.scrollParent(el);
  }
  if (!parent) {
    return;
  }
  $.scrollTo(el, parent, ...args);
  for (var image of parent.getElementsByTagName("img")) {
    if (!image.complete) {
      (function() {
        let timeout;
        const onLoad = function(event) {
          clearTimeout(timeout);
          unbind(event.target);
          return $.scrollTo(el, parent, ...args);
        };
        var unbind = (target) => $.off(target, "load", onLoad);
        $.on(image, "load", onLoad);
        return timeout = setTimeout(unbind.bind(null, image), 3e3);
      })();
    }
  }
};
$.lockScroll = function(el, fn) {
  const parent = $.scrollParent(el);
  if (parent) {
    let { top } = $.rect(el);
    if (![document.body, document.documentElement].includes(parent)) {
      top -= $.rect(parent).top;
    }
    fn();
    parent.scrollTop = $.offset(el, parent).top - top;
  } else {
    fn();
  }
};
$.openDetailsAncestors = function(el) {
  while (el) {
    if (el.tagName === "DETAILS") {
      el.open = true;
    }
    el = el.parentElement;
  }
};
var smoothScroll = smoothStart = smoothEnd = smoothDistance = smoothDuration = null;
$.smoothScroll = function(el, end) {
  smoothEnd = end;
  if (smoothScroll) {
    const newDistance = smoothEnd - smoothStart;
    smoothDuration += Math.min(300, Math.abs(smoothDistance - newDistance));
    smoothDistance = newDistance;
    return;
  }
  smoothStart = el.scrollTop;
  smoothDistance = smoothEnd - smoothStart;
  smoothDuration = Math.min(300, Math.abs(smoothDistance));
  const startTime = Date.now();
  smoothScroll = function() {
    const p = Math.min(1, (Date.now() - startTime) / smoothDuration);
    const y = Math.max(
      0,
      Math.floor(
        smoothStart + smoothDistance * (p < 0.5 ? 2 * p * p : p * (4 - p * 2) - 1)
      )
    );
    el.scrollTop = y;
    if (p === 1) {
      return smoothScroll = null;
    } else {
      return requestAnimationFrame(smoothScroll);
    }
  };
  return requestAnimationFrame(smoothScroll);
};
$.makeArray = function(object) {
  if (Array.isArray(object)) {
    return object;
  } else {
    return Array.prototype.slice.apply(object);
  }
};
$.arrayDelete = function(array, object) {
  const index2 = array.indexOf(object);
  if (index2 >= 0) {
    array.splice(index2, 1);
    return true;
  } else {
    return false;
  }
};
$.isCollection = (object) => Array.isArray(object) || typeof /** @type {{ item?: unknown }} */
object?.item === "function";
var ESCAPE_HTML_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;"
};
var ESCAPE_HTML_REGEXP = /[&<>"'\/]/g;
$.escape = (string) => string.replace(ESCAPE_HTML_REGEXP, (match) => ESCAPE_HTML_MAP[match]);
var ESCAPE_REGEXP = /([.*+?^=!:${}()|\[\]\/\\])/g;
$.escapeRegexp = (string) => string.replace(ESCAPE_REGEXP, "\\$1");
$.urlDecode = (string) => decodeURIComponent(string.replace(/\+/g, "%20"));
$.urlDecodeFragment = (string) => decodeURIComponent(string);
$.classify = function(string) {
  const parts = string.split("_");
  for (let i2 = 0; i2 < parts.length; i2++) {
    var substr = parts[i2];
    parts[i2] = substr[0].toUpperCase() + substr.slice(1);
  }
  return parts.join("");
};
$.noop = function() {
};
$.download = function(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
};
var hrefOf = (value2) => typeof value2 === "string" ? value2 : value2.href;
$.popup = function(value2) {
  try {
    window.open(hrefOf(value2), "_blank", "noopener");
  } catch (error2) {
    const win = window.open();
    if (win.opener) {
      win.opener = null;
    }
    win.location = /** @type {string & Location} */
    hrefOf(value2);
  }
};
var isMac = null;
$.isMac = () => isMac != null ? isMac : isMac = navigator.userAgent.includes("Mac");
var isIE = null;
$.isIE = () => isIE != null ? isIE : isIE = navigator.userAgent.includes("MSIE") || navigator.userAgent.includes("rv:11.0");
var isChromeForAndroid = null;
$.isChromeForAndroid = () => isChromeForAndroid != null ? isChromeForAndroid : isChromeForAndroid = navigator.userAgent.includes("Android") && /Chrome\/([.0-9])+ Mobile/.test(navigator.userAgent);
var isAndroid = null;
$.isAndroid = () => isAndroid != null ? isAndroid : isAndroid = navigator.userAgent.includes("Android");
var isIOS = null;
$.isIOS = () => isIOS != null ? isIOS : isIOS = navigator.userAgent.includes("iPhone") || navigator.userAgent.includes("iPad");
$.overlayScrollbarsEnabled = function() {
  if (!$.isMac()) {
    return false;
  }
  const div = document.createElement("div");
  div.setAttribute(
    "style",
    "width: 100px; height: 100px; overflow: scroll; position: absolute"
  );
  document.body.appendChild(div);
  const result = div.offsetWidth === div.clientWidth;
  document.body.removeChild(div);
  return result;
};
var HIGHLIGHT_DEFAULTS = {
  className: "highlight",
  delay: 1e3
};
$.highlight = function(el, options) {
  options = { ...HIGHLIGHT_DEFAULTS, ...options || {} };
  el.classList.add(options.className);
  setTimeout(() => el.classList.remove(options.className), options.delay);
};

// assets/javascripts/app/db.js
var useIndexedDBOf = (db) => (
  /** @type {{ useIndexedDB: boolean }} */
  /** @type {unknown} */
  db
);
var DB = class _DB {
  static NAME = "docs";
  static VERSION = 15;
  /**
   * The docs' entry indexes, by slug, as `[mtime, index]`. Not one store per
   * doc: a doc's index is cached before it is enabled (see App#enableDoc), so
   * a store of its own wouldn't exist yet. And not inside the doc's own store
   * either, where `index` is the doc's home page and DB#store clears
   * everything it holds on install.
   */
  static INDEXES_STORE = "indexes";
  /** Probes for IndexedDB support and prepares the callback queue. */
  constructor() {
    this.versionMultipler = $.isIE() ? 1e5 : 1e9;
    useIndexedDBOf(this).useIndexedDB = this.useIndexedDB();
    this.callbacks = [];
  }
  /**
   * Opens the database and runs `fn` with it, or with nothing when IndexedDB
   * is unavailable. Callbacks queued while an open is in flight share it.
   *
   * @param {(db?: IDBDatabase) => void} [fn]
   */
  db(fn) {
    if (!this.useIndexedDB) {
      return fn();
    }
    if (fn) {
      this.callbacks.push(fn);
    }
    if (this.open) {
      return;
    }
    try {
      this.open = true;
      const req = indexedDB.open(
        _DB.NAME,
        _DB.VERSION * this.versionMultipler + this.userVersion()
      );
      req.onsuccess = (event) => this.onOpenSuccess(
        /** @type {IDBEvent} */
        event
      );
      req.onerror = (event) => this.onOpenError(
        /** @type {IDBEvent} */
        event
      );
      req.onupgradeneeded = (event) => this.onUpgradeNeeded(event);
    } catch (error2) {
      this.fail("exception", error2);
    }
  }
  /**
   * Runs the queued callbacks, unless the database turns out to be empty or
   * buggy.
   *
   * @param {IDBEvent} event
   */
  onOpenSuccess(event) {
    let error2;
    const db = (
      /** @type {IDBEvent} */
      /** @type {unknown} */
      event.target.result
    );
    if (db.objectStoreNames.length === 0) {
      try {
        db.close();
      } catch (error1) {
      }
      this.open = false;
      this.fail("empty");
    } else if (error2 = this.buggyIDB(db)) {
      try {
        db.close();
      } catch (error22) {
      }
      this.open = false;
      this.fail("buggy", error2);
    } else {
      this.runCallbacks(db);
      this.open = false;
      db.close();
    }
  }
  /** @param {IDBEvent} event */
  onOpenError(event) {
    event.preventDefault();
    this.open = false;
    const { error: error2 } = (
      /** @type {IDBEvent} */
      event.target
    );
    switch (error2.name) {
      case "QuotaExceededError":
        this.onQuotaExceededError();
        break;
      case "VersionError":
        this.onVersionError();
        break;
      case "InvalidStateError":
        this.fail("private_mode");
        break;
      default:
        this.fail("cant_open", error2);
    }
  }
  /**
   * Turns IndexedDB off for the rest of the session and drains the queue.
   *
   * @param {string} reason
   * @param {unknown} [error]
   */
  fail(reason, error2) {
    this.cachedDocs = null;
    useIndexedDBOf(this).useIndexedDB = false;
    if (!this.reason) {
      this.reason = reason;
    }
    if (!this.error) {
      this.error = error2;
    }
    if (error2) {
      if (typeof console.error === "function") {
        console.error("IDB error", error2);
      }
    }
    this.runCallbacks();
    if (error2 && reason === "cant_open") {
      const { name, message } = (
        /** @type {{ name?: string, message?: string }} */
        error2
      );
      Raven.captureMessage(`${name}: ${message}`, {
        level: "warning",
        fingerprint: [name]
      });
    }
  }
  /** Drops the database and tells the app, so it can warn the user. */
  onQuotaExceededError() {
    this.reset();
    this.db();
    app.onQuotaExceeded();
    Raven.captureMessage("QuotaExceededError", { level: "warning" });
  }
  /** Reopens at the stored version, to tell a schema bump from a user one. */
  onVersionError() {
    const req = indexedDB.open(_DB.NAME);
    req.onsuccess = (event) => {
      return this.handleVersionMismatch(
        /** @type {IDBRequest<IDBDatabase>} */
        event.target.result.version
      );
    };
    req.onerror = (event) => {
      event.preventDefault();
      return this.fail("cant_open", req.error);
    };
  }
  /**
   * @param {number} actualVersion The version the stored database is at.
   */
  handleVersionMismatch(actualVersion) {
    if (Math.floor(actualVersion / this.versionMultipler) !== _DB.VERSION) {
      this.fail("version");
    } else {
      this.setUserVersion(actualVersion - _DB.VERSION * this.versionMultipler);
      this.db();
    }
  }
  /**
   * @param {IDBDatabase} db
   * @returns {unknown} The error a known-broken implementation throws, if any.
   */
  buggyIDB(db) {
    if (this.checkedBuggyIDB) {
      return;
    }
    this.checkedBuggyIDB = true;
    try {
      this.idbTransaction(db, {
        stores: $.makeArray(db.objectStoreNames).slice(0, 2),
        mode: "readwrite"
      }).abort();
      return;
    } catch (error2) {
      return error2;
    }
  }
  /**
   * @param {IDBDatabase} [db] Omitted when the database couldn't be opened.
   */
  runCallbacks(db) {
    let fn;
    while (fn = this.callbacks.shift()) {
      fn(db);
    }
  }
  /**
   * Creates an object store per enabled doc, plus the two the app keeps for
   * itself: the installed docs' mtimes, and the cached entry indexes.
   *
   * @param {IDBVersionChangeEvent} event
   */
  onUpgradeNeeded(event) {
    const db = (
      /** @type {IDBEvent} */
      /** @type {unknown} */
      event.target.result
    );
    if (!db) {
      return;
    }
    const objectStoreNames = $.makeArray(db.objectStoreNames);
    for (var store of ["docs", _DB.INDEXES_STORE]) {
      if (!$.arrayDelete(objectStoreNames, store)) {
        try {
          db.createObjectStore(store);
        } catch (error2) {
        }
      }
    }
    for (var doc of app.docs.all()) {
      if (!$.arrayDelete(objectStoreNames, doc.slug)) {
        try {
          db.createObjectStore(doc.slug);
        } catch (error1) {
        }
      }
    }
    for (var name of objectStoreNames) {
      try {
        db.deleteObjectStore(name);
      } catch (error2) {
      }
    }
  }
  /**
   * Replaces the doc's stored pages. Whatever was there before is cleared.
   *
   * @param {Doc} doc
   * @param {Record<string, string>} data The doc's pages, by path.
   * @param {number} mtime
   * @param {() => void} onSuccess
   * @param {(error?: unknown) => void} onError
   * @param {boolean} [_retry] Internal: whether a failure may bump the schema and try again.
   */
  store(doc, data, mtime, onSuccess, onError, _retry) {
    if (_retry == null) {
      _retry = true;
    }
    this.db((db) => {
      if (!db) {
        onError();
        return;
      }
      const retry = () => {
        this.migrate();
        setTimeout(() => {
          return this.store(doc, data, mtime, onSuccess, onError, false);
        }, 0);
      };
      let txn;
      try {
        txn = this.idbTransaction(db, {
          stores: ["docs", doc.slug],
          mode: "readwrite",
          ignoreError: false
        });
      } catch (error2) {
        if (error2.name === "NotFoundError" && _retry) {
          retry();
        } else {
          onError(error2);
        }
        return;
      }
      txn.oncomplete = () => {
        if (this.cachedDocs != null) {
          this.cachedDocs[doc.slug] = mtime;
        }
        onSuccess();
      };
      txn.onerror = (event) => {
        event.preventDefault();
        if (txn.error?.name === "NotFoundError" && _retry) {
          retry();
        } else {
          onError(event);
        }
      };
      let store = txn.objectStore(doc.slug);
      store.clear();
      for (var path2 in data) {
        var content = data[path2];
        store.add(content, path2);
      }
      store = txn.objectStore("docs");
      store.put(mtime, doc.slug);
    });
  }
  /**
   * Removes the doc's pages.
   *
   * @param {Doc} doc
   * @param {() => void} onSuccess
   * @param {(error?: unknown) => void} onError
   * @param {boolean} [_retry] Internal: whether a failure may bump the schema and try again.
   */
  unstore(doc, onSuccess, onError, _retry) {
    if (_retry == null) {
      _retry = true;
    }
    this.db((db) => {
      if (!db) {
        onError();
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: ["docs", doc.slug],
        mode: "readwrite",
        ignoreError: false
      });
      txn.oncomplete = () => {
        if (this.cachedDocs != null) {
          delete this.cachedDocs[doc.slug];
        }
        onSuccess();
      };
      txn.onerror = (event) => {
        event.preventDefault();
        if (txn.error?.name === "NotFoundError" && _retry) {
          this.migrate();
          setTimeout(() => {
            return this.unstore(doc, onSuccess, onError, false);
          }, 0);
        } else {
          onError(event);
        }
      };
      let store = txn.objectStore("docs");
      store.delete(doc.slug);
      store = txn.objectStore(doc.slug);
      store.clear();
    });
  }
  // Reads back everything that store() wrote for a doc: its pages and the
  // mtime it was installed with. Calls back with null when the doc isn't
  // installed or can't be read.
  /**
   * Reads the doc's stored pages, for a backup.
   *
   * @param {Doc} doc
   * @param {(result: { mtime: number, data: unknown } | null) => void} callback
   */
  dump(doc, callback) {
    this.db((db) => {
      if (!db || !db.objectStoreNames.contains(doc.slug)) {
        callback(null);
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: ["docs", doc.slug],
        mode: "readonly",
        ignoreError: false,
        ignoreAbort: false
      });
      const data = {};
      let failed = false;
      let mtime = null;
      txn.oncomplete = () => callback(failed || !mtime ? null : { mtime, data });
      txn.onerror = function(event) {
        event.preventDefault();
        failed = true;
      };
      txn.onabort = function(event) {
        event.preventDefault();
        callback(null);
      };
      txn.objectStore("docs").get(doc.slug).onsuccess = (event) => {
        mtime = /** @type {IDBEvent} */
        event.target.result;
      };
      const req = txn.objectStore(doc.slug).openCursor();
      req.onsuccess = (event) => {
        const cursor = (
          /** @type {IDBEvent} */
          event.target.result
        );
        if (!cursor) {
          return;
        }
        data[cursor.key] = cursor.value;
        cursor.continue();
      };
    });
  }
  /**
   * @param {Doc} doc
   * @param {(version: number | false) => void} fn The stored `mtime`, or `false` when it isn't installed.
   */
  version(doc, fn) {
    const version = this.cachedVersion(doc);
    if (version != null) {
      fn(version);
      return;
    }
    this.db((db) => {
      if (!db) {
        fn(false);
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: ["docs"],
        mode: "readonly"
      });
      const store = txn.objectStore("docs");
      const req = store.get(doc.slug);
      req.onsuccess = function() {
        fn(req.result);
      };
      req.onerror = function(event) {
        event.preventDefault();
        fn(false);
      };
    });
  }
  /**
   * Runs `fn` with the indexes store, or with nothing when the database can't
   * hand it over — unavailable, or old enough to predate the store, in which
   * case the schema is bumped so that the next open creates it.
   *
   * @param {IDBTransactionMode} mode
   * @param {(store?: IDBObjectStore) => void} fn
   */
  indexes(mode, fn) {
    this.db((db) => {
      let store;
      if (db) {
        try {
          store = this.idbTransaction(db, {
            stores: [_DB.INDEXES_STORE],
            mode
          }).objectStore(_DB.INDEXES_STORE);
        } catch (error2) {
          if (error2?.name === "NotFoundError") {
            this.migrate();
          }
        }
      }
      fn(store);
    });
  }
  /**
   * Reads a doc's cached entry index.
   *
   * @param {Doc} doc
   * @param {number} mtime The build to read it for; one cached for an earlier
   *   build is passed over, and overwritten when the doc is fetched again.
   * @param {(index?: unknown) => void} fn Called with the index, or with
   *   nothing when there isn't a usable one. Never before `loadIndex` returns;
   *   Doc#load and its callers rely on it.
   */
  loadIndex(doc, mtime, fn) {
    this.indexes("readonly", (store) => {
      const req = store?.get(doc.slug);
      if (!req) {
        const index2 = this.importIndex(doc, mtime);
        setTimeout(() => fn(index2), 0);
        return;
      }
      req.onsuccess = () => {
        const cached = req.result;
        fn(cached?.[0] === mtime ? cached[1] : this.importIndex(doc, mtime));
      };
      req.onerror = function(event) {
        event.preventDefault();
        fn();
      };
    });
  }
  /**
   * @param {Doc} doc
   * @param {number} mtime The build the index was fetched for.
   * @param {unknown} index
   * @param {() => void} [fn] Called once the write has been committed, and not
   *   at all when there was nowhere to write it.
   */
  storeIndex(doc, mtime, index2, fn) {
    this.indexes("readwrite", (store) => {
      if (!store) {
        return;
      }
      store.put([mtime, index2], doc.slug);
      if (fn) {
        store.transaction.oncomplete = fn;
      }
    });
  }
  /** @param {Doc} doc */
  deleteIndex(doc) {
    this.indexes("readwrite", (store) => store?.delete(doc.slug));
  }
  /**
   * Drops every cached index, including any an earlier version of the app left
   * in localStorage and hasn't been asked for yet.
   *
   * @param {() => void} fn Called once they are gone — and called even when the
   *   transaction doesn't go through, so that a caller waiting to reload does.
   */
  clearIndexes(fn) {
    for (var doc of app.docs.all().concat(app.disabledDocs.all())) {
      app.localStorage.del(doc.slug);
    }
    this.indexes("readwrite", (store) => {
      if (!store) {
        fn();
        return;
      }
      store.clear();
      const txn = store.transaction;
      const done = () => {
        txn.oncomplete = txn.onerror = txn.onabort = null;
        fn();
      };
      txn.oncomplete = done;
      txn.onerror = txn.onabort = (event) => {
        event.preventDefault();
        done();
      };
    });
  }
  /**
   * Moves an index an earlier version of the app cached in localStorage into
   * the database, on the read that goes looking for it — nothing is moved for
   * a doc that is never loaded, and nothing holds up the boot.
   *
   * Remove once the app has had a release or two to empty localStorage out.
   *
   * @param {Doc} doc
   * @param {number} mtime
   * @returns {unknown} The index, when localStorage held a current one.
   */
  importIndex(doc, mtime) {
    const cached = app.localStorage.get(doc.slug);
    if (!Array.isArray(cached)) {
      return;
    }
    if (cached[0] !== mtime) {
      app.localStorage.del(doc.slug);
      return;
    }
    this.storeIndex(doc, mtime, cached[1], () => app.localStorage.del(doc.slug));
    return cached[1];
  }
  /**
   * @param {Doc} doc
   * @returns {number | false | undefined} `undefined` when the cache isn't loaded yet.
   */
  cachedVersion(doc) {
    if (!this.cachedDocs) {
      return;
    }
    return this.cachedDocs[doc.slug] || false;
  }
  /**
   * @param {Doc[]} docs
   * @param {(versions: Record<string, number | false> | false) => void} fn
   */
  versions(docs, fn) {
    const versions = this.cachedVersions(docs);
    if (versions) {
      fn(versions);
      return;
    }
    return this.db((db) => {
      if (!db) {
        fn(false);
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: ["docs"],
        mode: "readonly"
      });
      txn.oncomplete = function() {
        fn(result);
      };
      const store = txn.objectStore("docs");
      var result = {};
      docs.forEach((doc) => {
        const req = store.get(doc.slug);
        req.onsuccess = function() {
          result[doc.slug] = req.result;
        };
        req.onerror = function(event) {
          event.preventDefault();
          result[doc.slug] = false;
        };
      });
    });
  }
  /**
   * @param {Doc[]} docs
   * @returns {Record<string, number | false> | undefined} `undefined` when the cache isn't loaded yet.
   */
  cachedVersions(docs) {
    if (!this.cachedDocs) {
      return;
    }
    const result = {};
    for (var doc of docs) {
      result[doc.slug] = this.cachedVersion(doc);
    }
    return result;
  }
  /**
   * Reads an entry's page, from the offline store when it is there and from
   * the network otherwise.
   *
   * @param {Entry} entry
   * @param {(html: string) => void} onSuccess
   * @param {() => void} onError
   * @returns {{ abort: () => void } | undefined} The pending request, when it
   *   went to the network.
   */
  load(entry, onSuccess, onError) {
    if (this.shouldLoadWithIDB(entry)) {
      this.loadWithIDB(
        entry,
        onSuccess,
        () => this.loadWithXHR(entry, onSuccess, onError)
      );
      return;
    }
    return this.loadWithXHR(entry, onSuccess, onError);
  }
  /**
   * @param {Entry} entry
   * @param {(html: string) => void} onSuccess
   * @param {() => void} onError
   * @returns {{ abort: () => void }}
   */
  loadWithXHR(entry, onSuccess, onError) {
    return ajax({
      url: entry.fileUrl(),
      dataType: "html",
      success: onSuccess,
      error: onError
    });
  }
  /**
   * @param {Entry} entry
   * @param {(html: string) => void} onSuccess
   * @param {() => void} onError Called when the page isn't stored, so the caller can fall back.
   */
  loadWithIDB(entry, onSuccess, onError) {
    return this.db((db) => {
      if (!db) {
        onError();
        return;
      }
      if (!db.objectStoreNames.contains(entry.doc.slug)) {
        onError();
        this.loadDocsCache(db);
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: [entry.doc.slug],
        mode: "readonly"
      });
      const store = txn.objectStore(entry.doc.slug);
      const req = store.get(entry.dbPath());
      req.onsuccess = function() {
        if (req.result) {
          onSuccess(req.result);
        } else {
          onError();
        }
      };
      req.onerror = function(event) {
        event.preventDefault();
        onError();
      };
      this.loadDocsCache(db);
    });
  }
  /**
   * Reads every doc's stored `mtime` into memory, once per session.
   *
   * @param {IDBDatabase} db
   */
  loadDocsCache(db) {
    if (this.cachedDocs) {
      return;
    }
    this.cachedDocs = {};
    const txn = this.idbTransaction(db, {
      stores: ["docs"],
      mode: "readonly"
    });
    txn.oncomplete = () => {
      setTimeout(() => this.checkForCorruptedDocs(), 50);
    };
    const req = txn.objectStore("docs").openCursor();
    req.onsuccess = (event) => {
      const cursor = (
        /** @type {IDBEvent} */
        event.target.result
      );
      if (!cursor) {
        return;
      }
      this.cachedDocs[cursor.key] = cursor.value;
      cursor.continue();
    };
    req.onerror = function(event) {
      event.preventDefault();
    };
  }
  /** Looks for docs whose store is missing its index page, and drops them. */
  checkForCorruptedDocs() {
    this.db((db) => {
      let slug;
      this.corruptedDocs = [];
      const docs = (() => {
        const result = [];
        for (var key in this.cachedDocs) {
          var value2 = this.cachedDocs[key];
          if (value2) {
            result.push(key);
          }
        }
        return result;
      })();
      if (docs.length === 0) {
        return;
      }
      for (slug of docs) {
        if (!app.docs.findBy("slug", slug)) {
          this.corruptedDocs.push(slug);
        }
      }
      for (slug of this.corruptedDocs) {
        $.arrayDelete(docs, slug);
      }
      if (docs.length === 0) {
        setTimeout(() => this.deleteCorruptedDocs(), 0);
        return;
      }
      const txn = this.idbTransaction(db, {
        stores: docs,
        mode: "readonly",
        ignoreError: false
      });
      txn.oncomplete = () => {
        if (this.corruptedDocs.length > 0) {
          setTimeout(() => this.deleteCorruptedDocs(), 0);
        }
      };
      for (var doc of docs) {
        txn.objectStore(doc).get("index").onsuccess = (event) => {
          if (!/** @type {IDBEvent} */
          event.target.result) {
            this.corruptedDocs.push(
              /** @type {IDBObjectStore} */
              /** @type {IDBEvent} */
              event.target.source.name
            );
          }
        };
      }
    });
  }
  /** Forgets the docs `checkForCorruptedDocs` found. */
  deleteCorruptedDocs() {
    this.db((db) => {
      let doc;
      const txn = this.idbTransaction(db, {
        stores: ["docs"],
        mode: "readwrite",
        ignoreError: false
      });
      const store = txn.objectStore("docs");
      while (doc = this.corruptedDocs.pop()) {
        this.cachedDocs[doc] = false;
        store.delete(doc);
      }
    });
    Raven.captureMessage("corruptedDocs", {
      level: "info",
      extra: { docs: this.corruptedDocs.join(",") }
    });
  }
  /**
   * @param {Entry} entry
   * @returns {boolean} Whether the entry's doc is installed.
   */
  shouldLoadWithIDB(entry) {
    return this.useIndexedDB && (!this.cachedDocs || this.cachedDocs[entry.doc.slug]);
  }
  /**
   * @param {IDBDatabase} db
   * @param {DBTransactionOptions} options
   * @returns {IDBTransaction}
   */
  idbTransaction(db, options) {
    app.lastIDBTransaction = [options.stores, options.mode];
    const txn = db.transaction(options.stores, options.mode);
    if (options.ignoreError !== false) {
      txn.onerror = function(event) {
        event.preventDefault();
      };
    }
    if (options.ignoreAbort !== false) {
      txn.onabort = function(event) {
        event.preventDefault();
      };
    }
    return txn;
  }
  /** Deletes the whole database. */
  reset() {
    try {
      indexedDB?.deleteDatabase(_DB.NAME);
    } catch (error2) {
    }
  }
  /**
   * @returns {boolean} Whether IndexedDB can be used at all. Replaced by its
   *   own result in the constructor.
   */
  useIndexedDB() {
    try {
      if (!app.isSingleDoc() && window.indexedDB) {
        return true;
      } else {
        this.reason = "not_supported";
        return false;
      }
    } catch (error2) {
      return false;
    }
  }
  /** Bumps the user's schema version, forcing the next open to upgrade. */
  migrate() {
    app.settings.set("schema", this.userVersion() + 1);
  }
  /** @param {number} version */
  setUserVersion(version) {
    app.settings.set("schema", version);
  }
  /** @returns {number} */
  userVersion() {
    return app.settings.get("schema");
  }
};

// assets/javascripts/lib/ask.js
var STOPWORDS = new Set(
  "a an and any are as at be been but by can could did do does doing for from get give had has have how i if in into is it its just like me my need of on or our please should show so some tell than that the their them then there these they thing this to us use used using want was we were what whats when where which who why will with work works would you your explain mean means meaning difference between vs versus".split(" ")
);
var SYNONYMS = {
  k8s: ["kubernetes"],
  kube: ["kubernetes"],
  js: ["javascript"],
  ts: ["typescript"],
  py: ["python"],
  golang: ["go"],
  hashmap: ["hash", "map"],
  hashtable: ["hash", "map"],
  dict: ["dictionary"],
  dicts: ["dictionary"],
  segfault: ["segmentation", "fault"],
  sigsegv: ["segmentation", "fault"],
  npe: ["nullpointerexception"],
  oom: ["memory"],
  ml: ["machine", "learning"],
  dl: ["deep", "learning"],
  nn: ["neural", "network"],
  llm: ["language", "model"],
  llms: ["language", "model"],
  db: ["database"],
  oop: ["object", "class"],
  dp: ["dynamic", "programming"],
  bst: ["binary", "search", "tree"],
  bfs: ["breadth"],
  dfs: ["depth"],
  regex: ["regular", "expression"],
  virtualenv: ["virtual", "environment", "venv"],
  repo: ["repository"],
  auth: ["authentication"],
  lb: ["load", "balancer"],
  parallelism: ["concurrency"],
  delete: ["remove"],
  folder: ["directory"],
  crash: ["error"],
  bug: ["error"],
  fast: ["performance"],
  slow: ["performance"]
};
var COMPARISON_RGX = /\b(vs\.?|versus|difference|differences|differ|compare|compared|better|or)\b/i;
var QUESTION_RGX = /^(what|whats|what's|how|why|when|where|which|who|is|are|can|does|do|should|explain|difference|compare)\b/i;
var FILTER_RGX = /\b(level|difficulty|tech|technology):("[^"]*"|\S*)/gi;
var K1 = 1.4;
var WEIGHTS = { title: 7, errors: 6, keywords: 5, questions: 3, technology: 2, summary: 2, words: 0.6 };
var MIN_COVERAGE = 0.45;
var MIN_COVERAGE_LONG = 0.28;
var ANSWER_BOOST = 1.5;
function stem(word) {
  if (word.length > 5 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 5 && /(ss|sh|ch|x)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word)) word = word.slice(0, -1);
  if (word.length > 6 && word.endsWith("ing")) word = undouble(word.slice(0, -3));
  else if (word.length > 5 && word.endsWith("ed")) word = undouble(word.slice(0, -2));
  return word.length > 4 && word.endsWith("e") ? word.slice(0, -1) : word;
}
var undouble = (word) => /([bdgmnprt])\1$/.test(word) ? word.slice(0, -1) : word;
var split = (text) => text.replace(/={2,3}/g, (operator) => operator.length === 3 ? " tripleequals " : " doubleequals ").toLowerCase().match(/[a-z0-9][a-z0-9_+#]*/g) || [];
function tokenize(text) {
  return split(text).map(stem);
}
var essence = (text) => new Set(split(text).filter((word) => !STOPWORDS.has(word)).map(stem));
function overlap(a, b) {
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared ? shared / (a.size + b.size - shared) : 0;
}
function parseQuery(query2) {
  const filters = {};
  const text = query2.replace(FILTER_RGX, (_, name, value2) => {
    value2 = value2.replace(/"/g, "").toLowerCase();
    filters[/^(level|difficulty)$/i.test(name) ? "difficulty" : "technology"] = value2;
    return " ";
  });
  return { text: text.replace(/\s+/g, " ").trim(), filters };
}
function isQuestion(query2) {
  const text = query2.trim();
  return text.split(/\s+/).length > 2 || QUESTION_RGX.test(text) && /\s/.test(text);
}
function isPhrasedAsQuestion(query2) {
  return /\s/.test(query2.trim()) && (QUESTION_RGX.test(query2) || /\b(vs\.?|versus|difference)\b/i.test(query2));
}
function awaitsMoreWords(query2) {
  return /\S\s+\S/.test(query2) || QUESTION_RGX.test(query2);
}
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before = [];
  let previous = Array.from({ length: b.length + 1 }, (_, i2) => i2);
  for (let i2 = 1; i2 <= a.length; i2++) {
    const row = [i2];
    let best = i2;
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(
        previous[j] + 1,
        row[j - 1] + 1,
        previous[j - 1] + (a[i2 - 1] === b[j - 1] ? 0 : 1)
      );
      if (i2 > 1 && j > 1 && a[i2 - 1] === b[j - 2] && a[i2 - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], before[j - 2] + 1);
      }
      best = Math.min(best, row[j]);
    }
    if (best > max) return max + 1;
    before = previous;
    previous = row;
  }
  return previous[b.length];
}
var AskIndex = class {
  /** @param {LearnPageData[]} pages */
  constructor(pages) {
    this.pages = pages;
    this.postings = /* @__PURE__ */ new Map();
    this.titles = pages.map((page2) => tokenize(page2.title));
    this.answers = pages.map((page2) => [...page2.questions, page2.title].map(essence));
    pages.forEach((page2, i2) => this.add(page2, i2));
  }
  /**
   * @param {LearnPageData} page
   * @param {number} id
   */
  add(page2, id) {
    const count = (word, weight) => {
      let posting = this.postings.get(word);
      if (!posting) this.postings.set(word, posting = /* @__PURE__ */ new Map());
      posting.set(id, (posting.get(id) || 0) + weight);
    };
    const field = (text, weight) => {
      for (const word of new Set(tokenize(text))) count(word, weight);
    };
    field(page2.title, WEIGHTS.title);
    field(page2.keywords.join(" "), WEIGHTS.keywords);
    field(page2.questions.join(" "), WEIGHTS.questions);
    field(page2.errors.join(" "), WEIGHTS.errors);
    field(`${page2.technology} ${page2.category}`, WEIGHTS.technology);
    field(page2.summary, WEIGHTS.summary);
    for (const item of page2.words.split(" ")) {
      const [word, times] = item.split("*");
      if (word) count(stem(word), WEIGHTS.words * Math.min(Number(times) || 1, 6));
    }
  }
  /**
   * Finds the words of the index a word of the query stands for: itself, its
   * synonyms, a word it begins, or the closest spelling.
   *
   * @param {string} word Lowercased, not stemmed.
   * @returns {Array<{ words: string[], weight: number }>}
   */
  expand(word) {
    const own = stem(word);
    const synonyms = (Object.hasOwn(SYNONYMS, word) ? SYNONYMS[word] : void 0)?.map(stem);
    const known = this.postings.has(own);
    if (synonyms) {
      const groups = synonyms.map((s) => ({ words: [s], weight: 1 / synonyms.length }));
      return known ? [...groups, { words: [own], weight: 0.6 }] : groups;
    }
    if (known) return [{ words: [own], weight: 1 }];
    if (own.length < 4) return [{ words: [], weight: 0.5 }];
    const starts2 = [];
    for (const candidate of this.postings.keys()) {
      if (candidate.startsWith(own)) starts2.push(candidate);
    }
    if (starts2.length) return [{ words: starts2.slice(0, 12), weight: 0.8 }];
    if (own.length < 5) return [{ words: [], weight: 0.5 }];
    const max = own.length > 7 ? 2 : 1;
    let best = max + 1;
    let closest = [];
    for (const candidate of this.postings.keys()) {
      if (candidate.length < 4) continue;
      const distance = editDistance(own, candidate, Math.min(best, max));
      if (distance < best) {
        best = distance;
        closest = [candidate];
      } else if (distance === best && distance <= max) {
        closest.push(candidate);
      }
    }
    return [{ words: closest, weight: closest.length ? 0.75 : 0.5 }];
  }
  /**
   * @param {string} query A question, a few words or an error message. May
   *   carry filters: see `parseQuery`.
   * @param {number} [limit]
   * @returns {AskResult[]} The best pages, best first. Empty when nothing
   *   covers enough of the query to be an answer.
   */
  ask(query2, limit = 8) {
    const { text, filters } = parseQuery(query2);
    const allowed = (i2) => this.matches(this.pages[i2], filters);
    let words = split(text);
    const meaningful = words.filter((word) => !STOPWORDS.has(word));
    words = [...new Set(meaningful)];
    if (!words.length) {
      if (!filters.technology && !filters.difficulty) return [];
      return this.pages.map((page2, i2) => ({ page: page2, score: 1, i: i2 })).filter(({ i: i2 }) => allowed(i2)).slice(0, limit);
    }
    const total = this.pages.length;
    const found = /* @__PURE__ */ new Map();
    let possible = 0;
    const asked = /* @__PURE__ */ new Set();
    for (const { words: terms, weight } of words.flatMap((word) => this.expand(word))) {
      terms.forEach((term) => asked.add(term));
      const strengths = /* @__PURE__ */ new Map();
      for (const term of terms) {
        for (const [id, strength] of this.postings.get(term) || []) {
          strengths.set(id, Math.max(strengths.get(id) || 0, strength));
        }
      }
      const idf = Math.log(1 + (total - strengths.size + 0.5) / (strengths.size + 0.5));
      possible += idf * weight;
      for (const [id, strength] of strengths) {
        const entry = found.get(id) || { score: 0, covered: 0, strongest: 0 };
        entry.score += idf * weight * strength * (K1 + 1) / (strength + K1);
        entry.covered += idf * weight * (strength >= WEIGHTS.summary ? 1 : 0.5);
        entry.strongest = Math.max(entry.strongest, strength);
        found.set(id, entry);
      }
    }
    const compares = COMPARISON_RGX.test(text);
    const minimum = words.length > 6 ? MIN_COVERAGE_LONG : MIN_COVERAGE;
    const results = [];
    for (const [id, { score: score2, covered, strongest }] of found) {
      const coverage = covered / possible;
      if (coverage < minimum || strongest < WEIGHTS.summary || !allowed(id)) continue;
      const page2 = this.pages[id];
      const title = this.titles[id];
      const named = title.filter((word) => asked.has(word)).length / title.length;
      let rank = score2 * (0.4 + 0.6 * coverage) * (1 + 0.5 * named);
      const answers = Math.max(0, ...this.answers[id].map((answer) => overlap(answer, asked)));
      rank *= 1 + ANSWER_BOOST * answers ** 2;
      if (compares && page2.category === "Comparisons") rank *= 1.5;
      results.push({ page: page2, score: rank });
    }
    results.sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title));
    const best = results[0]?.score || 0;
    return results.filter(({ score: score2 }) => score2 > best * 0.35).slice(0, limit);
  }
  /**
   * @param {LearnPageData} page
   * @param {AskFilters} filters
   * @returns {boolean}
   */
  matches(page2, { technology, difficulty }) {
    return (!difficulty || page2.difficulty.startsWith(difficulty)) && (!technology || page2.technology.toLowerCase().startsWith(technology));
  }
};

// assets/javascripts/app/learn.js
var Learn = class _Learn {
  static SLUG = "learn";
  /** @type {Doc | undefined} */
  doc;
  /** @type {AskIndex | undefined} */
  index;
  /**
   * Takes in the Learn doc once its index has loaded.
   *
   * @param {Doc} doc
   */
  setup(doc) {
    if (doc.slug !== _Learn.SLUG || !doc.learn) {
      return;
    }
    this.doc = doc;
    this.index = new AskIndex(doc.learn);
    this.byPath = new Map(doc.learn.map((page2) => [page2.path, page2]));
    this.byReference = /* @__PURE__ */ new Map();
    for (const page2 of doc.learn) {
      if (page2.reference && !this.byReference.has(page2.reference)) {
        this.byReference.set(page2.reference, page2);
      }
    }
    this.installOnce();
  }
  /** @returns {boolean} Whether pages should open in Learn Mode. */
  isPreferred() {
    return app.settings.get("readingMode") !== "reference";
  }
  /**
   * @param {Entry} entry
   * @returns {boolean}
   */
  isLearn(entry) {
    return entry.doc.slug === _Learn.SLUG;
  }
  /**
   * @param {Entry} entry
   * @returns {LearnPageData | undefined} The Learn page's data, or that of the
   *   Learn page explaining an official one.
   */
  pageFor(entry) {
    if (this.isLearn(entry)) {
      return this.byPath?.get(entry.path);
    }
    return this.byReference?.get(`${entry.doc.slug_without_version}/${entry.dbPath()}`);
  }
  /**
   * Where the router should go instead of an official page: its Learn page,
   * when there is one and Learn Mode is on. A link to a section inside the
   * page is left alone, since it asks for that exact spot.
   *
   * @param {Entry} entry
   * @param {string} [hash]
   * @returns {string | undefined}
   */
  redirectFor(entry, hash) {
    if (hash || entry.path.includes("#") || this.isLearn(entry) || !this.isPreferred()) {
      return;
    }
    const page2 = this.pageFor(entry);
    return page2 && this.doc.fullPath(page2.path);
  }
  /**
   * @param {LearnPageData} page
   * @returns {string | undefined} The official page inside the app, when its
   *   doc is enabled and has it.
   */
  referencePath(page2) {
    if (!page2.reference) {
      return;
    }
    const slash = page2.reference.indexOf("/");
    const doc = app.docs.findBySlug(page2.reference.slice(0, slash));
    return doc?.findEntryByPathAndHash(page2.reference.slice(slash + 1))?.fullPath();
  }
  /**
   * @param {string} query
   * @returns {Entry[]} The entries of the Learn pages that answer the query.
   */
  ask(query2) {
    if (!this.index) {
      return [];
    }
    const results = this.index.ask(query2, isQuestion(query2) ? 8 : 4);
    return (
      /** @type {Entry[]} */
      results.map(({ page: page2 }) => this.doc.entries.findBy("path", page2.path)).filter(Boolean)
    );
  }
  /**
   * Stores the Learn pages offline the first time, without being asked: they
   * are small, and are what one wants on a train. Only once, so that removing
   * them from the Offline page sticks.
   */
  installOnce() {
    if (app.isSingleDoc() || app.settings.get("learnInstalled")) {
      return;
    }
    this.doc.getInstallStatus((status) => {
      if (status.installed) {
        app.settings.set("learnInstalled", 1);
      } else {
        this.doc.install(() => app.settings.set("learnInstalled", 1), $.noop);
      }
    });
  }
};
var learn = new Learn();

// assets/javascripts/lib/events.js
var Events = class {
  /**
   * Registered callbacks, keyed by event name. Created on first `on` call.
   *
   * @type {Record<string, EventCallback[]> | undefined}
   */
  _callbacks;
  /**
   * The event being dispatched, while `trigger` is running.
   *
   * @type {{ name: string, args: unknown[] } | null}
   */
  eventInProgress;
  /**
   * @param {string} event One or more event names, separated by spaces.
   * @param {EventCallback} callback
   * @returns {this}
   */
  on(event, callback) {
    if (event.includes(" ")) {
      for (var name of event.split(" ")) {
        this.on(name, callback);
      }
    } else {
      this._callbacks ||= {};
      this._callbacks[event] ||= [];
      this._callbacks[event].push(callback);
    }
    return this;
  }
  /**
   * @param {string} event One or more event names, separated by spaces.
   * @param {EventCallback} callback The same reference that was passed to `on`.
   * @returns {this}
   */
  off(event, callback) {
    let callbacks2, index2;
    if (event.includes(" ")) {
      for (var name of event.split(" ")) {
        this.off(name, callback);
      }
    } else if ((callbacks2 = this._callbacks?.[event]) && (index2 = callbacks2.indexOf(callback)) >= 0) {
      callbacks2.splice(index2, 1);
      if (!callbacks2.length) {
        delete this._callbacks[event];
      }
    }
    return this;
  }
  /**
   * @param {string} event A single event name.
   * @param {...unknown} args Passed on to each callback.
   * @returns {this}
   */
  trigger(event, ...args) {
    this.eventInProgress = { name: event, args };
    const callbacks2 = this._callbacks?.[event];
    if (callbacks2) {
      for (const callback of callbacks2.slice(0)) {
        if (typeof callback === "function") {
          callback(...args);
        }
      }
    }
    this.eventInProgress = null;
    if (event !== "all") {
      this.trigger("all", event, ...args);
    }
    return this;
  }
  /**
   * Removes every callback registered for the given events.
   *
   * @param {string} event One or more event names, separated by spaces.
   * @returns {this}
   */
  removeEvent(event) {
    if (this._callbacks != null) {
      for (var name of event.split(" ")) {
        delete this._callbacks[name];
      }
    }
    return this;
  }
};

// assets/javascripts/lib/local_storage_store.js
var LocalStorageStore = class LocalStorageStore2 {
  /**
   * @param {string} key
   * @returns {unknown} The stored value, or `undefined` if it is missing or unreadable.
   */
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch (error2) {
    }
  }
  /**
   * @param {string} key
   * @param {unknown} value
   * @returns {boolean | undefined} `true` when stored, `undefined` when it failed.
   */
  set(key, value2) {
    try {
      localStorage.setItem(key, JSON.stringify(value2));
      return true;
    } catch (error2) {
    }
  }
  /**
   * @param {string} key
   * @returns {boolean | undefined} `true` when removed, `undefined` when it failed.
   */
  del(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error2) {
    }
  }
  /**
   * @returns {boolean | undefined} `true` when cleared, `undefined` when it failed.
   */
  reset() {
    try {
      localStorage.clear();
      return true;
    } catch (error2) {
    }
  }
};

// assets/javascripts/lib/settings_store.js
var SettingsStore = class _SettingsStore {
  /** The localStorage key everything is stored under. */
  static KEY = "settings";
  /**
   * The sessionStorage key the once-a-session analytics prompt is tracked by.
   * Not a setting: it was a session cookie, and is meant to last a visit.
   */
  static ASKED_KEY = "analyticsConsentAsked";
  /**
   * Hook called when a value read back after a write doesn't match what was
   * written. Replaced by the app at boot; a no-op by default.
   *
   * @param {string} key
   * @param {SettingValue | boolean} value The value that was written.
   * @param {SettingValue} actual The value that was read back.
   */
  static onBlocked(key, value2, actual) {
  }
  /** Opens the store and takes in whatever is still in cookies. */
  constructor() {
    this.storage = new LocalStorageStore();
    this.migrate();
  }
  /**
   * @param {string} key
   * @returns {SettingValue} The stored value, as a number when it is all digits.
   */
  get(key) {
    return parse(this.dump()[key]);
  }
  /**
   * Writing `false` deletes the key; `true` is stored as `1`.
   *
   * @param {string} key
   * @param {SettingValue | boolean} value
   */
  set(key, value2) {
    if (value2 === false) {
      this.del(key);
      return;
    }
    if (value2 === true) {
      value2 = 1;
    }
    value2 = parse(value2);
    const settings = this.dump();
    settings[key] = "" + value2;
    this.storage.set(_SettingsStore.KEY, settings);
    const actual = this.get(key);
    if (actual !== value2) {
      _SettingsStore.onBlocked(key, value2, actual);
    }
  }
  /** @param {string} key */
  del(key) {
    const settings = this.dump();
    delete settings[key];
    this.storage.set(_SettingsStore.KEY, settings);
  }
  /** Clears every setting, and the flags that outlive them. */
  reset() {
    this.storage.del(_SettingsStore.KEY);
    try {
      sessionStorage.removeItem(_SettingsStore.ASKED_KEY);
    } catch (error2) {
    }
  }
  /**
   * @returns {Record<string, string>} Every setting, unparsed. Read back out of
   *   storage each time, so that a second tab's writes aren't held stale.
   */
  dump() {
    const settings = this.storage.get(_SettingsStore.KEY);
    return settings && typeof settings === "object" ? (
      /** @type {Record<string, string>} */
      settings
    ) : {};
  }
  /**
   * Takes in the settings an earlier version of the app left in cookies, and
   * expires them. Does nothing once they are gone.
   *
   * What is already stored wins, being the newer of the two. Cookies with a
   * single leading underscore belong to the analytics vendors, not to us.
   * Nothing is expired unless the write lands, or a browser that won't take
   * the settings would be left with no copy of them at all.
   *
   * Remove once the app has had a release or two to empty the jar out.
   */
  migrate() {
    try {
      if (!document.cookie) {
        return;
      }
    } catch (error2) {
      return;
    }
    const settings = this.dump();
    const names = [];
    for (var cookie of document.cookie.split(/;\s?/)) {
      if (cookie[0] === "_") {
        continue;
      }
      const [name, value2] = cookie.split("=");
      const key = decode2(name);
      if (key === _SettingsStore.ASKED_KEY) {
        try {
          sessionStorage.setItem(key, "1");
        } catch (error2) {
        }
      } else if (!(key in settings)) {
        settings[key] = decode2(value2 || "");
      }
      names.push(name);
    }
    if (!names.length) {
      return;
    }
    if (!this.storage.set(_SettingsStore.KEY, settings)) {
      return;
    }
    names.forEach(expireCookie);
  }
};
var expireCookie = (name) => {
  document.cookie = `${name}=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT`;
};
var parse = (value2) => typeof value2 === "string" && /^\d+$/.test(value2) ? parseInt(value2, 10) : value2;
var decode2 = (value2) => {
  try {
    return decodeURIComponent(value2);
  } catch (error2) {
    return value2;
  }
};
var settingsStore = new SettingsStore();

// assets/javascripts/templates/error_tmpl.js
var error_tmpl_exports = {};
__export(error_tmpl_exports, {
  bootError: () => bootError,
  notFoundPage: () => notFoundPage,
  offlineError: () => offlineError,
  pageLoadError: () => pageLoadError,
  unsupportedBrowser: () => unsupportedBrowser
});
var error = function(title, text, links) {
  if (text == null) {
    text = "";
  }
  if (links == null) {
    links = "";
  }
  if (text) {
    text = `<p class="_error-text">${text}</p>`;
  }
  if (links) {
    links = `<p class="_error-links">${links}</p>`;
  }
  return `<div class="_error"><h1 class="_error-title">${title}</h1>${text}${links}</div>`;
};
var back = '<a href="#" data-behavior="back" class="_error-link">Go back</a>';
var notFoundPage = () => error(
  " Page not found. ",
  " It may be missing from the source documentation or this could be a bug. ",
  back
);
var pageLoadError = () => error(
  " The page failed to load. ",
  ` It may be missing from the server (try reloading the app) or you could be offline (try <a href="/offline">installing the documentation for offline usage</a> when online again).<br>
If you're online and you keep seeing this, you're likely behind a proxy or firewall that blocks cross-domain requests. `,
  ` ${back} &middot; <a href="/#${location2.pathname}" target="_top" class="_error-link">Reload</a>
&middot; <a href="#" class="_error-link" data-retry>Retry</a> `
);
var bootError = () => error(
  " The app failed to load. ",
  ` Check your Internet connection and try <a href="#" data-behavior="reload">reloading</a>.<br>
If you keep seeing this, you're likely behind a proxy or firewall that blocks cross-domain requests. `
);
var offlineError = function(reason, exception) {
  if (reason === "storage_blocked") {
    return error(" Local storage must be enabled to use offline mode. ");
  }
  reason = (() => {
    switch (reason) {
      case "not_supported":
        return ` CharanDocs requires IndexedDB to cache documentations for offline access.<br>
Unfortunately your browser either doesn't support IndexedDB or doesn't make it available. `;
      case "buggy":
        return ` CharanDocs requires IndexedDB to cache documentations for offline access.<br>
Unfortunately your browser's implementation of IndexedDB contains bugs that prevent CharanDocs from using it. `;
      case "private_mode":
        return ` Your browser appears to be running in private mode.<br>
This prevents CharanDocs from caching documentations for offline access.`;
      case "exception":
        return ` An error occurred when trying to open the IndexedDB database:<br>
<code class="_label">${exception.name}: ${exception.message}</code> `;
      case "cant_open":
        return ` An error occurred when trying to open the IndexedDB database:<br>
<code class="_label">${exception.name}: ${exception.message}</code><br>
This could be because you're browsing in private mode or have disallowed offline storage on the domain. `;
      case "version":
        return ` The IndexedDB database was modified with a newer version of the app.<br>
<a href="#" data-behavior="reload">Reload the page</a> to use offline mode. `;
      case "empty":
        return ' The IndexedDB database appears to be corrupted. Try <a href="#" data-behavior="reset">resetting the app</a>. ';
    }
  })();
  return error("Offline mode is unavailable.", reason);
};
var unsupportedBrowser = `<div class="_fail">
  <h1 class="_fail-title">Your browser is unsupported, sorry.</h1>
  <p class="_fail-text">CharanDocs is an API documentation browser which supports the following browsers:
  <ul class="_fail-list">
    <li>Recent versions of Firefox, Chrome, or Opera
    <li>Safari 16.4+
    <li>Edge 89+
    <li>iOS 16.4+
  </ul>
  <p class="_fail-text">
    If you're unable to upgrade, we apologize.
    We decided to prioritize speed and new features over support for older browsers.
  <p class="_fail-text">
    Note: if you're already using one of the browsers above, check your settings and add-ons.
    The app uses feature detection, not user agent sniffing.
  <p class="_fail-text">
    &mdash; CharanDocs
</div>`;

// assets/javascripts/templates/notice_tmpl.js
var notice_tmpl_exports = {};
__export(notice_tmpl_exports, {
  copyFailedNotice: () => copyFailedNotice,
  disabledDocNotice: () => disabledDocNotice,
  noOriginalLinkNotice: () => noOriginalLinkNotice,
  singleDocNotice: () => singleDocNotice
});
var notice = (text) => `<p class="_notice-text">${text}</p>`;
var singleDocNotice = (doc) => notice(` You're browsing the ${doc.fullName} documentation. To browse all docs, go to
<a href="/" target="_top">${location2.host}</a> (or press <code>esc</code>). `);
var disabledDocNotice = () => notice(` <strong>This documentation is disabled.</strong>
To enable it, go to <a href="/settings" class="_notice-link">Preferences</a>. `);
var noOriginalLinkNotice = () => notice(` The original page link is not available for this documentation. `);
var copyFailedNotice = () => notice(` Couldn't copy the original page link to the clipboard. `);

// assets/javascripts/templates/notif_tmpl.js
var notif_tmpl_exports = {};
__export(notif_tmpl_exports, {
  notifAnalyticsConsent: () => notifAnalyticsConsent,
  notifError: () => notifError,
  notifImportInvalid: () => notifImportInvalid,
  notifInvalidLocation: () => notifInvalidLocation,
  notifNews: () => notifNews,
  notifQuotaExceeded: () => notifQuotaExceeded,
  notifShare: () => notifShare,
  notifStorageBlocked: () => notifStorageBlocked,
  notifUpdateDocs: () => notifUpdateDocs,
  notifUpdateReady: () => notifUpdateReady,
  notifUpdates: () => notifUpdates
});

// tmp/static/news_tmpl.js
var newsPage = () => ` <h1 class="_lined-heading">Changelog</h1>
<p class="_note">
For development updates, follow the project on <a href="https://github.com/charanbalaji2005/charandocs">GitHub</a>.
<div class="_news">${newsList(news)}</div> `;
var newsList = function(e, a = {}) {
  let o = (/* @__PURE__ */ new Date()).getUTCFullYear(), t = "";
  for (let n of e) {
    const e2 = new Date(n[0]);
    false !== a.years && o !== e2.getUTCFullYear() && (o = e2.getUTCFullYear(), t += `<h2 class="_block-heading">${o}</h2>`), t += newsItem(e2, n.slice(1));
  }
  return t;
};
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var newsItem = function(e, a) {
  e = `<span class="_news-date">${MONTHS[e.getUTCMonth()]} ${e.getUTCDate()}</span>`;
  let o = "";
  for (let t = 0; t < a.length; t++) {
    let n = a[t];
    n = n.split("\n");
    o += `<div class="_news-row">${0 === t ? e : ""} ${`<span class="_news-title">${n.shift()}</span>`} ${n.join("<br>")}</div>`;
  }
  return o;
};
var news = [["2026-12-25", 'CharanDocs: <a href="/learn/">Learn Mode</a>, question search and <a href="/library">My Library</a>\nThe entries below are the history of <a href="https://github.com/freeCodeCamp/devdocs">DevDocs</a>, on which CharanDocs is based.'], ["2026-10-11", 'New documentation: <a href="/typst/">Typst</a>'], ["2026-10-09", 'New documentations: <a href="/tanstack_query/">TanStack Query</a>, <a href="/tanstack_router/">TanStack Router</a>'], ["2026-09-04", 'New documentation: <a href="/valibot/">Valibot</a>'], ["2026-08-15", 'New documentations: <a href="/rack/">Rack</a>, <a href="/pytest/">pytest</a>'], ["2026-07-27", 'New documentation: <a href="/tokio/">Tokio</a>'], ["2026-07-09", 'New documentation: <a href="/maplibre_gl/">MapLibre GL JS</a>'], ["2026-07-08", 'New documentation: <a href="/odin/">Odin</a>'], ["2026-07-03", 'New documentations: <a href="/celery/">Celery</a>, <a href="/rabbit_mq/">RabbitMQ</a>, <a href="/coldfusion/">ColdFusion</a>'], ["2026-06-02", 'New documentation: <a href="/powershell/">PowerShell</a>'], ["2026-05-26", 'New documentations: <a href="/opentofu/">OpenTofu</a>, <a href="/cyclejs/">Cycle.js</a>, <a href="/polars/">Polars</a>'], ["2026-02-14", 'New documentation: <a href="/couchdb/">CouchDB</a>'], ["2025-10-19", 'New documentations: <a href="/lit/">Lit</a>, <a href="/graphviz/">Graphviz</a>, <a href="/bun/">Bun</a>'], ["2025-07-14", 'New documentation: <a href="/tcllib/">Tcllib</a>'], ["2025-06-27", 'New documentation: <a href="/zsh/">Zsh</a>'], ["2025-06-04", 'New documentation: <a href="/es_toolkit/">es-toolkit</a>'], ["2025-05-28", 'New documentation: <a href="/vertx/">Vert.x</a>'], ["2025-02-23", 'New documentation: <a href="/threejs/">Three.js</a>'], ["2025-02-16", 'New documentation: <a href="/openlayers/">OpenLayers</a>'], ["2024-11-23", 'New documentation: <a href="/duckdb/">DuckDB</a>'], ["2024-08-20", 'New documentation: <a href="/man/">Linux man pages</a>'], ["2024-07-28", 'New documentation: <a href="/opengl/">OpenGL</a>'], ["2024-06-12", 'New documentations: <a href="/nextjs/">Next.js</a>, <a href="/click/">click</a>'], ["2024-01-24", 'New documentation: <a href="/playwright/">Playwright</a>'], ["2024-01-20", 'New documentation: <a href="/htmx/">htmx</a>'], ["2024-01-12", 'New documentation: <a href="/hammerspoon/">Hammerspoon</a>'], ["2024-01-05", 'New documentation: <a href="/bazel/">Bazel</a>'], ["2023-10-09", 'New documentations: <a href="/hapi/">hapi</a>, <a href="/joi/">joi</a>, <a href="/nushell/">Nushell</a>, <a href="/varnish/">Varnish</a>'], ["2023-08-24", 'New documentation: <a href="/fluture/">Fluture</a>'], ["2022-12-20", 'New documentations: <a href="/qunit/">QUnit</a>, <a href="/wagtail/">Wagtail</a>'], ["2022-11-04", 'New documentation: <a href="/vueuse/">VueUse</a>'], ["2022-10-10", 'New documentation: <a href="/astro/">Astro</a>'], ["2022-10-09", 'New documentations: <a href="/fastapi/">FastAPI</a>, <a href="/vitest/">Vitest</a>'], ["2022-10-02", 'New documentation: <a href="/svelte/">Svelte</a>'], ["2022-09-21", 'Added HTTP/3 to <a href="/http/">HTTP</a>'], ["2022-09-06", 'New documentation: <a href="/date_fns/">date-fns</a>'], ["2022-08-27", 'New documentations: <a href="/sanctuary/">Sanctuary</a>, <a href="/requests/">Requests</a>, <a href="/axios/">Axios</a>'], ["2022-05-03", 'New documentations: <a href="/kubernetes/">Kubernetes</a>, <a href="/kubectl/">Kubectl</a>'], ["2022-04-25", 'New documentation: <a href="/nix/">Nix</a>'], ["2022-03-31", 'New documentation: <a href="/eigen3/">Eigen3</a>'], ["2022-02-21", 'New documentation: <a href="/tailwindcss/">Tailwind CSS</a>'], ["2022-01-12", 'New documentation: <a href="/react_router/">React Router</a>'], ["2022-01-09", 'New documentation: <a href="/deno/">Deno</a>'], ["2021-12-29", 'New documentation: <a href="/point_cloud_library/">PointCloudLibrary</a>'], ["2021-12-27", 'New documentation: <a href="/zig/">Zig</a>'], ["2021-12-26", 'New documentation: <a href="/gnu_make/">GNU Make</a>'], ["2021-12-07", 'New documentation: <a href="/prettier/">Prettier</a>', 'Renamed documentation: <a href="/dom/">Web APIs</a>'], ["2021-12-05", 'New documentation: <a href="/esbuild/">esbuild</a>'], ["2021-12-04", 'New documentation: <a href="/vite/">Vite</a>'], ["2021-11-29", 'New documentation: <a href="/i3/">i3</a>'], ["2021-06-09", 'New documentation: <a href="/r/">R</a>'], ["2021-05-31", 'New documentation: <a href="/web_extensions/">Web Extensions</a>'], ["2021-05-26", 'New documentations: <a href="/latex/">LaTeX</a>, <a href="/jq/">jq</a>'], ["2021-04-29", 'Added <code class="_label">alt + c</code> shortcut to copy URL of original page.'], ["2021-02-26", 'New documentation: <a href="/react_bootstrap/">React Bootstrap</a>'], ["2021-01-03", 'New documentation: <a href="/ocaml/">OCaml</a>'], ["2020-12-23", 'New documentation: <a href="/gtk/">GTK</a>'], ["2020-12-07", 'New documentations: <a href="/flask/">Flask</a>, <a href="/groovy/">Groovy</a>, <a href="/jinja/">Jinja</a>, <a href="/werkzeug/">Werkzeug</a>'], ["2020-12-04", 'New documentation: <a href="/haproxy/">HAProxy</a>'], ["2020-11-17", 'TensorFlow has been split into <a href="/tensorflow/">TensorFlow Python</a>, <a href="/tensorflow_cpp/">TensorFlow C++</a>'], ["2020-11-14", 'New documentations: <a href="/pytorch/">PyTorch</a>, <a href="/spring_boot/">Spring Boot</a>'], ["2020-01-13", 'New “Automatic” theme: match your browser or system dark mode setting. <a href="/settings">Enable it in preferences</a>.'], ["2020-01-13", 'New documentation: <a href="/gnuplot/">Gnuplot</a>'], ["2019-10-26", 'New documentation: <a href="/sequelize/">Sequelize</a>'], ["2019-10-20", 'New documentations: <a href="/mariadb/">MariaDB</a> and <a href="/reactivex/">ReactiveX</a>'], ["2019-09-02", 'New documentations added over the last 3 weeks: <a href="/scala~2.13_library/">Scala</a>, <a href="/wordpress/">WordPress</a>, <a href="/cypress/">Cypress</a>, <a href="/saltstack/">SaltStack</a>, <a href="/composer/">Composer</a>, <a href="/vue_router/">Vue Router</a>, <a href="/vuex/">Vuex</a>, <a href="/pony/">Pony</a>, <a href="/rxjs/">RxJS</a>, <a href="/octave/">Octave</a>, <a href="/trio/">Trio</a>, <a href="/django_rest_framework/">Django REST Framework</a>, <a href="/enzyme/">Enzyme</a> and <a href="/gnu_cobol/">GnuCOBOL</a>'], ["2019-07-21", 'Fixed several bugs, added an option to automatically download documentation and <a href="https://github.com/freeCodeCamp/devdocs/pulls?utf8=%E2%9C%93&q=is%3Apr+is%3Aclosed+sort%3Aupdated-desc+closed%3A%3E2019-07-18+977+988+986+870+886+1024+979+975+941+831+1005+848+942" target="_blank">more</a>.'], ["2019-07-19", "Replaced the AppCache with a Service Worker (which makes DevDocs an installable PWA) and fixed layout preferences on Firefox."], ["2018-09-23", 'New documentations: <a href="/puppeteer/">Puppeteer</a> and <a href="/handlebars/">Handlebars.js</a>'], ["2018-08-12", 'New documentations: <a href="/dart/">Dart</a> and <a href="/qt/">Qt</a>'], ["2018-07-29", 'New documentations: <a href="/bash/">Bash</a>, <a href="/graphite/">Graphite</a> and <a href="/pygame/">Pygame</a>'], ["2018-07-08", 'New documentations: <a href="/leaflet/">Leaflet</a>, <a href="/terraform/">Terraform</a> and <a href="/koa/">Koa</a>'], ["2018-03-26", 'DevDocs is joining the freeCodeCamp community. Read the announcement <a href="https://medium.freecodecamp.org/devdocs-is-joining-the-freecodecamp-community-ae185a1c14a6" target="_blank">here</a>.'], ["2018-02-04", 'New documentations: <a href="/babel/">Babel</a>, <a href="/jekyll/">Jekyll</a> and <a href="/jsdoc/">JSDoc</a>'], ["2017-11-26", 'New documentations: <a href="/bluebird/">Bluebird</a>, <a href="/eslint/">ESLint</a> and <a href="/homebrew/">Homebrew</a>'], ["2017-11-18", 'Added print & PDF stylesheet.\nFeedback welcome on <a href="https://github.com/freeCodeCamp/devdocs" target="_blank" rel="noopener">GitHub</a>.'], ["2017-09-10", '<a href="/settings">Preferences</a> can now be exported and imported.'], ["2017-09-03", 'New documentations: <a href="/d/">D</a>, <a href="/nim/">Nim</a> and <a href="/vulkan/">Vulkan</a>'], ["2017-07-23", 'New documentation: <a href="/godot/">Godot</a>'], ["2017-06-04", 'New documentations: <a href="/electron/">Electron</a>, <a href="/pug/">Pug</a>, and <a href="/falcon/">Falcon</a>'], ["2017-05-14", 'New documentations: <a href="/jest/">Jest</a>, <a href="/jasmine/">Jasmine</a> and <a href="/liquid/">Liquid</a>'], ["2017-04-30", 'New documentation: <a href="/openjdk/">OpenJDK</a>'], ["2017-02-26", "Refreshed design.", 'Added <a href="/settings">Preferences</a>.'], ["2017-01-22", 'New <a href="/http/">HTTP</a> documentation (thanks Mozilla)'], ["2016-12-04", 'New documentations: <a href="/sqlite/">SQLite</a>, <a href="/codeception/">Codeception</a> and <a href="/codeceptjs/">CodeceptJS</a>'], ["2016-11-20", 'New documentations: <a href="/yarn/">Yarn</a>, <a href="/immutable/">Immutable.js</a> and <a href="/async/">Async</a>'], ["2016-10-10", 'New documentations: <a href="/scikit_learn/">scikit-learn</a> and <a href="/statsmodels/">Statsmodels</a>'], ["2016-09-18", 'New documentations: <a href="/pandas/">pandas</a> and <a href="/twig/">Twig</a>'], ["2016-09-05", 'New documentations: <a href="/fish/">Fish</a>, <a href="/bottle/">Bottle</a> and <a href="/scikit_image/">scikit-image</a>'], ["2016-08-07", 'New documentation: <a href="/docker/">Docker</a>'], ["2016-07-31", 'New documentations: <a href="/bootstrap~3/">Bootstrap 3</a> and <a href="/bootstrap~4/">Bootstrap 4</a>'], ["2016-07-24", 'New documentations: <a href="/julia/">Julia</a>, <a href="/crystal/">Crystal</a> and <a href="/redux/">Redux</a>'], ["2016-07-03", 'New documentations: <a href="/cmake/">CMake</a> and <a href="/matplotlib/">Matplotlib</a>'], ["2016-06-19", 'New documentation: <a href="/love/">L&Ouml;VE</a>'], ["2016-06-12", 'New documentation: <a href="/angular/">Angular 2</a>'], ["2016-06-05", 'New documentations: <a href="/kotlin/">Kotlin</a> and <a href="/padrino/">Padrino</a>'], ["2016-04-24", 'New documentations: <a href="/numpy/">NumPy</a> and <a href="/apache_pig/">Apache Pig</a>'], ["2016-04-17", 'New documentation: <a href="/perl/">Perl</a>'], ["2016-04-10", 'New documentations: <a href="/browser_support_tables/">Support tables (caniuse.com)</a>, <a href="/gcc/">GCC</a> and <a href="/gnu_fortran/">GNU Fortran</a>'], ["2016-03-27", 'New documentation: <a href="/typescript/">TypeScript</a>'], ["2016-03-06", 'New documentations: <a href="/tensorflow/">TensorFlow</a>, <a href="/haxe/">Haxe</a> and <a href="/ansible/">Ansible</a>'], ["2016-02-28", 'New documentations: <a href="/codeigniter/">CodeIgniter</a>, <a href="/nginx_lua_module/">nginx Lua Module</a> and <a href="/influxdata/">InfluxData</a>'], ["2016-02-15", 'New documentations: <a href="/cakephp/">CakePHP</a>, <a href="/chef/">Chef</a> and <a href="/ramda/">Ramda</a>'], ["2016-01-31", 'New documentations: <a href="/erlang/">Erlang</a> and <a href="/tcl_tk/">Tcl/Tk</a>'], ["2016-01-24", "&ldquo;Multi-version support&rdquo; has landed!"], ["2015-11-22", 'New documentations: <a href="/phoenix/">Phoenix</a>, <a href="/dojo/">Dojo</a>, <a href="/relay/">Relay</a> and <a href="/flow/">Flow</a>'], ["2015-11-08", 'New documentations: <a href="/elixir/">Elixir</a> and <a href="/vagrant/">Vagrant</a>'], ["2015-10-18", 'Added a "Copy to clipboard" button inside each code block.'], ["2015-09-13", 'New documentation: <a href="/phalcon/">Phalcon</a>'], ["2015-08-09", 'New documentation: <a href="/react_native/">React Native</a>'], ["2015-08-03", "Added an icon in the sidebar to constrain the width of the UI (visible when applicable)."], ["2015-08-02", 'New documentations: <a href="/q/">Q</a> and <a href="/opentsdb/">OpenTSDB</a>'], ["2015-07-26", 'Added search aliases (e.g. <code class="_label">$</code> is an alias for <code class="_label">jQuery</code>).\n<a href="/help#aliases">Click here</a> to see the full list. Feel free to suggest more on <a href="https://github.com/freeCodeCamp/devdocs/issues/new" target="_blank" rel="noopener">GitHub</a>.', 'Added <code class="_label">shift + &darr;/&uarr;</code> shortcut for scrolling (same as <code class="_label">alt + &darr;/&uarr;</code>).'], ["2015-07-05", 'New documentations: <a href="/drupal/">Drupal</a>, <a href="/vue/">Vue.js</a>, <a href="/phaser/">Phaser</a> and <a href="/webpack/">webpack</a>'], ["2015-05-24", 'New <a href="/rust/">Rust</a> documentation'], ["2015-04-26", 'New <a href="/apache_http_server/">Apache HTTP Server</a> and <a href="/npm/">npm</a> documentations'], ["2015-03-22", 'New <a href="/meteor/">Meteor</a> and <a href="/mocha/">mocha</a> documentations'], ["2015-02-22", 'Improved <a href="/http/">HTTP</a> documentation', 'New <a href="/minitest/">Minitest</a> documentation'], ["2015-02-16", "The sidebar is now resizable (drag & drop)."], ["2015-02-15", 'New <a href="/iojs/">io.js</a>, <a href="/symfony/">Symfony</a>, <a href="/clojure/">Clojure</a>, <a href="/lua/">Lua</a> and <a href="/yii1/">Yii 1.1</a> documentations'], ["2015-02-08", "New dark theme"], ["2015-01-13", '<a href="/offline">Offline mode</a> has landed!'], ["2014-12-21", 'New <a href="/react/">React</a>, <a href="/rethinkdb/">RethinkDB</a>, <a href="/socketio/">Socket.IO</a>, <a href="/modernizr/">Modernizr</a> and <a href="/bower/">Bower</a> documentations'], ["2014-11-30", 'New <a href="/phpunit/">PHPUnit</a> and <a href="/nokogiri/">Nokogiri</a> documentations'], ["2014-11-16", 'New <a href="/python2/">Python 2</a> documentation'], ["2014-11-09", 'New design\nFeedback welcome on <a href="https://github.com/freeCodeCamp/devdocs" target="_blank" rel="noopener">GitHub</a>.'], ["2014-10-19", 'New <a href="/svg/">SVG</a>, <a href="/marionette/">Marionette.js</a>, and <a href="/mongoose/">Mongoose</a> documentations'], ["2014-10-18", 'New <a href="/nginx/">nginx</a> documentation'], ["2014-10-13", 'New <a href="/xpath/">XPath</a> documentation'], ["2014-09-07", "Updated the HTML, CSS, JavaScript, and DOM documentations with additional content."], ["2014-08-04", 'New <a href="/django/">Django</a> documentation'], ["2014-07-27", 'New <a href="/markdown/">Markdown</a> documentation'], ["2014-07-05", 'New <a href="/cordova/">Cordova</a> documentation'], ["2014-07-01", 'New <a href="/chai/">Chai</a> and <a href="/sinon/">Sinon</a> documentations'], ["2014-06-15", 'New <a href="/requirejs/">RequireJS</a> documentation'], ["2014-06-14", 'New <a href="/haskell/">Haskell</a> documentation'], ["2014-05-25", 'New <a href="/laravel/">Laravel</a> documentation'], ["2014-05-04", 'New <a href="/express/">Express</a>, <a href="/grunt/">Grunt</a>, and <a href="/maxcdn/">MaxCDN</a> documentations'], ["2014-04-06", 'New <a href="/go/">Go</a> documentation'], ["2014-03-30", 'New <a href="/cpp/">C++</a> documentation'], ["2014-03-16", 'New <a href="/yii/">Yii</a> documentation'], ["2014-03-08", "Added path bar."], ["2014-02-22", 'New <a href="/c/">C</a> documentation'], ["2014-02-16", 'New <a href="/moment/">Moment.js</a> documentation'], ["2014-02-12", 'The root/category pages are now included in the search index (e.g. <a href="/#q=CSS">CSS</a>)'], ["2014-01-19", 'New <a href="/d3/">D3.js</a> and <a href="/knockout/">Knockout.js</a> documentations'], ["2014-01-18", 'DevDocs is now available as a <a href="https://marketplace.firefox.com/app/devdocs/">Firefox web app</a>.'], ["2014-01-12", 'Added <code class="_label">alt + g</code> shortcut for searching on Google.', 'Added <code class="_label">alt + r</code> shortcut for revealing the current page in the sidebar.'], ["2013-12-14", 'New <a href="/postgresql/">PostgreSQL</a> documentation'], ["2013-12-13", 'New <a href="/git/">Git</a> and <a href="/redis/">Redis</a> documentations'], ["2013-11-26", 'New <a href="/python/">Python</a> documentation'], ["2013-11-19", 'New <a href="/rails/">Ruby on Rails</a> documentation'], ["2013-11-16", 'New <a href="/ruby/">Ruby</a> documentation'], ["2013-10-24", 'DevDocs is now <a href="https://github.com/freeCodeCamp/devdocs">open source</a>.'], ["2013-10-09", 'DevDocs is now available as a <a href="https://chrome.google.com/webstore/detail/devdocs/mnfehgbmkapmjnhcnbodoamcioleeooe">Chrome web app</a>.'], ["2013-09-22", 'New <a href="/php/">PHP</a> documentation'], ["2013-09-06", 'New <a href="/lodash/">Lo-Dash</a> documentation ', 'On mobile devices you can now search a specific documentation by typing its name and <code class="_label">Space</code>.'], ["2013-09-01", 'New <a href="/jqueryui/">jQuery UI</a> and <a href="/jquerymobile/">jQuery Mobile</a> documentations'], ["2013-08-28", "New smartphone interface\nTested on iOS 6+ and Android 4.1+"], ["2013-08-25", 'New <a href="/ember/">Ember.js</a> documentation'], ["2013-08-18", 'New <a href="/coffeescript/">CoffeeScript</a> documentation', "URL search now automatically opens the first result."], ["2013-08-13", 'New <a href="/angularjs/">Angular.js</a> documentation'], ["2013-08-11", 'New <a href="/sass/">Sass</a> and <a href="/less/">Less</a> documentations'], ["2013-08-05", 'New <a href="/node/">Node.js</a> documentation'], ["2013-08-03", "Added support for OpenSearch"], ["2013-07-30", 'New <a href="/backbone/">Backbone.js</a> documentation'], ["2013-07-27", "You can now customize the list of documentations.\nNew docs will be hidden by default, but you'll see a notification when there are new releases.", 'New <a href="/http/">HTTP</a> documentation'], ["2013-07-15", 'URL search now works with single documentations: <a href="/#q=js%20sort">devdocs.io/#q=js sort</a>'], ["2013-07-13", "Added syntax highlighting", "Added documentation versions"], ["2013-07-11", 'New <a href="/underscore/">Underscore.js</a> documentation ', "Improved compatibility with tablets\nA mobile version is planned as soon as other high priority features have been implemented."], ["2013-07-10", `You can now search specific documentations.
Simply type the documentation's name and press <code class="_label">Tab</code>.
The name is fuzzy matched so you can use abbreviations like <code>js</code> for <code>JavaScript</code>.`], ["2013-07-08", "Improved search with fuzzy matching and better results\nFor example, searching <code>jqmka</code> now returns <code>jQuery.makeArray()</code>.", "DevDocs finally has an icon.", '<code class="_label">space</code> has replaced <code class="_label">alt + space</code> for scrolling down.'], ["2013-07-06", 'New <a href="/dom/">DOM</a> and <a href="/dom_events/">DOM Events</a> documentations\nDevDocs now includes almost all reference documents available on the Mozilla Developer Network.\nBig thank you to Mozilla and all the people that contributed to MDN.', 'Implemented URL search: <a href="/#q=sort">devdocs.io/#q=sort</a>'], ["2013-07-02", 'New <a href="/javascript/">JavaScript</a> documentation'], ["2013-06-28", "DevDocs made the front page of Hacker News!\nHi everyone &mdash; thanks for trying DevDocs.\nPlease bear with me while I fix bugs and scramble to add more docs.\nThis is only v1. There's a lot more to come."], ["2013-06-18", "Initial release"]];

// assets/javascripts/templates/notif_tmpl.js
var notif = function(title, html) {
  html = html.replace(/<a /g, '<a class="_notif-link" ');
  return ` <h5 class="_notif-title">${title}</h5>
${html}
<button type="button" class="_notif-close" title="Close"><svg><use xlink:href="#icon-close"/></svg>Close</a>`;
};
var textNotif = (title, message) => notif(title, `<p class="_notif-text">${message}`);
var notifUpdateReady = () => textNotif(
  '<span data-behavior="reboot">CharanDocs has been updated.</span>',
  '<span data-behavior="reboot"><a href="#" data-behavior="reboot">Reload the page</a> to use the new version.</span>'
);
var notifError = () => textNotif(
  " Oops, an error occurred. ",
  ` Try <a href="#" data-behavior="hard-reload">reloading</a>, and if the problem persists,
<a href="#" data-behavior="reset">resetting the app</a>.<br>
You can also report this issue on <a href="https://github.com/charanbalaji2005/charandocs/issues/new" target="_blank" rel="noopener">GitHub</a>. `
);
var notifQuotaExceeded = () => textNotif(
  " The offline database has exceeded its size limitation. ",
  " Unfortunately this quota can't be detected programmatically, and the database can't be opened while over the quota, so it had to be reset. "
);
var notifStorageBlocked = () => textNotif(
  " Please enable local storage. ",
  " CharanDocs will not work properly if local storage is disabled. "
);
var notifInvalidLocation = () => textNotif(
  ` CharanDocs must be loaded from ${config.production_host} `,
  " Otherwise things are likely to break. "
);
var notifImportInvalid = () => textNotif(
  " Oops, an error occurred. ",
  " The file you selected is invalid. "
);
var notifNews = (news2) => notif(
  "Changelog",
  `<div class="_notif-content _notif-news">${newsList(news2, {
    years: false
  })}</div>`
);
var notifUpdates = function(docs, disabledDocs) {
  let doc;
  let html = '<div class="_notif-content _notif-news">';
  if (docs.length > 0) {
    html += '<div class="_news-row">';
    html += '<ul class="_notif-list">';
    for (doc of docs) {
      html += `<li>${doc.name}`;
      if (doc.release) {
        html += ` <code>&rarr;</code> ${doc.release}`;
      }
    }
    html += "</ul></div>";
  }
  if (disabledDocs.length > 0) {
    html += '<div class="_news-row"><p class="_news-title">Disabled:';
    html += '<ul class="_notif-list">';
    for (doc of disabledDocs) {
      html += `<li>${doc.name}`;
      if (doc.release) {
        html += ` <code>&rarr;</code> ${doc.release}`;
      }
      html += '<span class="_notif-info"><a href="/settings">Enable</a></span>';
    }
    html += "</ul></div>";
  }
  return notif("Updates", `${html}</div>`);
};
var notifShare = () => textNotif(
  " Hi there! ",
  ` Like CharanDocs? Help us reach more developers by sharing the link with your friends on
<a href="/s/tw" target="_blank" rel="noopener">Twitter</a>, <a href="/s/fb" target="_blank" rel="noopener">Facebook</a>,
<a href="/s/re" target="_blank" rel="noopener">Reddit</a>, etc.<br>Thanks :) `
);
var notifUpdateDocs = () => textNotif(
  " Documentation updates available. ",
  ' <a href="/offline">Install them</a> as soon as possible to avoid broken pages. '
);
var notifAnalyticsConsent = () => textNotif(
  " Tracking cookies ",
  ` We would like to gather usage data about how CharanDocs is used through Google Analytics and Gauges. We only collect anonymous traffic information.
Please confirm if you accept our tracking cookies. You can always change your decision in the settings.
<br><span class="_notif-right"><a href="#" data-behavior="accept-analytics">Accept</a> or <a href="#" data-behavior="decline-analytics">Decline</a></span> `
);

// assets/javascripts/templates/pages/about_tmpl.js
var about_tmpl_exports = {};
__export(about_tmpl_exports, {
  aboutPage: () => aboutPage
});
var aboutPage = function() {
  let doc;
  const all_docs = app.docs.all().concat(...app.disabledDocs.all() || []);
  const docs = [];
  for (doc of all_docs) {
    if (!docs.find((d) => d.name === doc.name)) {
      docs.push(doc);
    }
  }
  return `<nav class="_toc" role="directory">
  <h3 class="_toc-title">Table of Contents</h3>
  <ul class="_toc-list">
    <li><a href="#copyright">Copyright</a>
    <li><a href="#plugins">Plugins</a>
    <li><a href="#faq">FAQ</a>
    <li><a href="#credits">Credits</a>
    <li><a href="#privacy">Privacy Policy</a>
  </ul>
</nav>

<h1 class="_lined-heading">CharanDocs: Personal Developer Knowledge Library</h1>
<p>CharanDocs puts simple, tested explanations (Learn Mode) next to the official documentation (Reference Mode), with instant search, question search, offline support, personal notes, a mobile version, a dark theme and keyboard shortcuts.
<p>It is maintained by <a href="${config.github_url}">charanbalaji2005 on GitHub</a>. The source code is at <a href="${config.repo_url}">${config.repo_url.replace("https://", "")}</a>.
<p>CharanDocs is an independent project derived from <a href="https://github.com/freeCodeCamp/devdocs">DevDocs</a>, which was created by <a href="https://thibaut.me">Thibaut Courouble</a> and is operated by <a href="https://www.freecodecamp.org/">freeCodeCamp</a>. The interface, the documentation engine and the scrapers come from DevDocs. CharanDocs is not affiliated with or endorsed by DevDocs or freeCodeCamp.

<h2 class="_block-heading" id="copyright">Copyright and License</h2>
<p class="_note">
  <strong>Copyright 2013–2026 Thibaut Courouble and <a href="https://github.com/freeCodeCamp/devdocs/graphs/contributors">other contributors</a></strong><br>
  This software is licensed under the terms of the Mozilla Public License v2.0.<br>
  You may obtain a copy of the source code of this version at <a href="${config.repo_url}">${config.repo_url.replace("https://", "")}</a>, and of the original at <a href="https://github.com/freeCodeCamp/devdocs">github.com/freeCodeCamp/devdocs</a>.<br>
  Changes made for CharanDocs, and the Learn Mode content, are copyright 2026 charanbalaji2005, under the same license.<br>
  For more information, see the <a href="https://github.com/freeCodeCamp/devdocs/blob/main/COPYRIGHT">COPYRIGHT</a>
  and <a href="https://github.com/freeCodeCamp/devdocs/blob/main/LICENSE">LICENSE</a> files.

<h2 class="_block-heading" id="plugins">Plugins and Extensions for DevDocs</h2>
<ul>
  <li><a href="https://sublime.wbond.net/packages/DevDocs">Sublime Text package</a>
  <li><a href="https://atom.io/packages/devdocs">Atom package</a>
  <li><a href="https://marketplace.visualstudio.com/items?itemName=deibit.devdocs">Visual Studio Code extension</a>
  <li><a href="https://github.com/yannickglt/alfred-devdocs">Alfred workflow</a>
  <li><a href="https://github.com/search?q=topic%3Adevdocs&type=Repositories">More…</a>
</ul>

<h2 class="_block-heading" id="faq">Questions & Answers</h2>
<dl>
  <dt>Where can I suggest new docs and features?
  <dd>In the <a href="${config.repo_url}/issues">issue tracker</a>.
  <dt>Where can I report bugs?
  <dd>In the <a href="${config.repo_url}/issues">issue tracker</a>. Thanks!
</dl>

<h2 class="_block-heading" id="credits">Credits</h2>

<p><strong>DevDocs, on which this project is built, gives special thanks to:</strong>
<ul>
  <li><a href="https://sentry.io/">Sentry</a> and <a href="https://get.gaug.es/?utm_source=devdocs&utm_medium=referral&utm_campaign=sponsorships" title="Real Time Web Analytics">Gauges</a> for offering a free account to DevDocs
  <li><a href="/s/maxcdn">MaxCDN</a>, <a href="/s/shopify">Shopify</a>, <a href="/s/jetbrains">JetBrains</a> and <a href="/s/code-school">Code School</a> for sponsoring DevDocs in the past
  <li><a href="https://www.heroku.com">Heroku</a> and <a href="https://newrelic.com/">New Relic</a> for providing awesome free service
  <li><a href="https://www.jeremykratz.com/">Jeremy Kratz</a> for the C/C++ logo
</ul>

<div class="_table">
  <table class="_credits">
    <tr>
      <th>Documentation
      <th>Copyright/License
      <th>Source code
    ${docs.map(
    (doc2) => `<tr><td><a href="${doc2.links?.home}">${doc2.name}</a></td><td>${doc2.attribution}</td><td><a href="${doc2.links?.code}">Source code</a></td></tr>`
  ).join("")}
  </table>
</div>

<h2 class="_block-heading" id="privacy">Privacy Policy</h2>
<ul>
  <li>The app has no accounts and does not collect personal information.
  <li>Your preferences, notes, bookmarks, progress and search history stay in this browser, in local storage. They are never sent anywhere.
  <li>Offline documentation is kept in IndexedDB, and the app itself in the browser's cache.
  <li>Analytics and crash reporting are off unless whoever hosts this copy supplies their own IDs. Analytics also need your consent, in the <a href="/settings">settings</a>.
</ul>`;
};

// assets/javascripts/templates/pages/help_tmpl.js
var help_tmpl_exports = {};
__export(help_tmpl_exports, {
  helpPage: () => helpPage
});
var helpPage = function() {
  const ctrlKey = $.isMac() ? "cmd" : "ctrl";
  const navKey = $.isMac() ? "cmd" : "alt";
  const arrowScroll = app.settings.get("arrowScroll");
  const aliases = Object.entries(config.docs_aliases);
  const middle = Math.ceil(aliases.length / 2);
  const aliases_one = aliases.slice(0, middle);
  const aliases_two = aliases.slice(middle);
  return `<nav class="_toc" role="directory">
  <h3 class="_toc-title">Table of Contents</h3>
  <ul class="_toc-list">
    <li><a href="#managing-documentations">Managing Documentations</a>
    <li><a href="#reading-modes">Learn and Reference Mode</a>
    <li><a href="#library">My Library</a>
    <li><a href="#search">Search</a>
    <li><a href="#shortcuts">Keyboard Shortcuts</a>
    <li><a href="#aliases">Search Aliases</a>
  </ul>
</nav>

<h1 class="_lined-heading">User Guide</h1>

<h2 class="_block-heading" id="managing-documentations">Managing Documentations</h2>
<p>
  Documentations can be enabled and disabled in the <a href="/settings">Preferences</a>.
  Alternatively, you can enable a documentation by searching for it in the main search
  and clicking the "Enable" link in the results.
  For faster and better search, only enable the documentations you plan on actively using.
<p>
  Once a documentation is enabled, it becomes part of the search and its content can be downloaded for offline access — and faster page loads when online — in the <a href="/offline">Offline</a> area.

<h2 class="_block-heading" id="reading-modes">Learn and Reference Mode</h2>
<p>
  <strong>Learn Mode</strong> shows a simple explanation with examples, diagrams and common mistakes.
  <strong>Reference Mode</strong> shows the official documentation, unchanged. Switch between them at the top of a page,
  or with <code class="_label">alt + l</code>. Your choice is remembered, and Learn Mode is used first.
<p>
  When a topic has no Learn page yet, the page says so and shows the official reference.
  See everything there is on the <a href="/learn/">Learn</a> page.

<h2 class="_block-heading" id="library">My Library</h2>
<p>
  Bookmark a page, write a note about it, or mark it as understood or for revision with the buttons at its top.
  To keep a command or a piece of code, point at it and select the bookmark icon.
  Everything is collected in <a href="/library">My Library</a>, which is stored in this browser only: export it now and then.

<h2 class="_block-heading" id="search">Search</h2>
<p>
  Ask a question to search the Learn pages: <a href="/#q=what is a kubernetes pod">what is a kubernetes pod</a>,
  or paste an error message. Spelling mistakes and other names for the same thing (<code class="_label">k8s</code>,
  <code class="_label">hashmap</code>) are fine. Add <code class="_label">level:beginner</code> or
  <code class="_label">tech:docker</code> to narrow the answers down.
<p>
  Type a name to search the official documentation.
<p>
  The search is case-insensitive and ignores whitespace. It supports fuzzy matching
  (e.g. <code class="_label">bgcp</code> matches <code class="_label">background-clip</code>)
  as well as aliases (full list <a href="#aliases">below</a>).
<dl>
  <dt id="doc_search">Searching a single documentation
  <dd>
    The search can be scoped to a single documentation by typing its name (or an abbreviation)
    and pressing <code class="_label">tab</code> (<code class="_label">space</code>&nbsp;on mobile).
    For example, to search the JavaScript documentation, enter <code class="_label">javascript</code>
    or <code class="_label">js</code>, then <code class="_label">tab</code>.<br>
    To clear the current scope, empty the search field and hit <code class="_label">backspace</code> or
    <code class="_label">esc</code>.
  <dt id="url_search">Prefilling the search field
  <dd>
    The search can be prefilled from the URL by visiting <a href="/#q=keyword" target="_top">${location2.host}/#q=keyword</a>.
    Characters after <code class="_label">#q=</code> will be used as search query.<br>
    To search a single documentation, add its name (or an abbreviation) and a space before the keyword:
    <a href="/#q=js%20date" target="_top">${location2.host}/#q=js date</a>.
  <dt id="browser_search">Searching using the address bar
  <dd>
    CharanDocs supports OpenSearch. It can easily be installed as a search engine on most web browsers:
    <ul>
      <li>On Chrome, the setup is done automatically. Simply press <code class="_label">tab</code> when ${location2.host} is autocompleted
          in the omnibox (to set a custom keyword, click <em>Manage search engines…</em> in Chrome's settings).
      <li>On Firefox, <a href="https://support.mozilla.org/en-US/kb/add-or-remove-search-engine-firefox#w_add-a-search-engine-from-the-address-bar">add the search from the address bar</a>:
          Click ••• in the address bar, and select <em>Add Search Engine</em>. Then, you can add a keyword for this search engine in the preferences.
</dl>
<p>
  <i>Note: the above search features only work for documentations that are enabled.</i>

<h2 class="_block-heading" id="shortcuts">Keyboard Shortcuts</h2>
<h3 class="_shortcuts-title">Sidebar</h3>
<dl class="_shortcuts-dl">
  <dt class="_shortcuts-dt">
    ${arrowScroll ? '<code class="_shortcut-code">shift</code> + ' : ""}
    <code class="_shortcut-code">&darr;</code>
    <code class="_shortcut-code">&uarr;</code>
  <dd class="_shortcuts-dd">Move selection
  <dt class="_shortcuts-dt">
    ${arrowScroll ? '<code class="_shortcut-code">shift</code> + ' : ""}
    <code class="_shortcut-code">&rarr;</code>
    <code class="_shortcut-code">&larr;</code>
  <dd class="_shortcuts-dd">Show/hide sub-list
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">enter</code>
  <dd class="_shortcuts-dd">Open selection
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">${ctrlKey} + enter</code>
  <dd class="_shortcuts-dd">Open selection in a new tab
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">${ctrlKey} + shift + &darr;</code>
    <code class="_shortcut-code">${ctrlKey} + shift + &uarr;</code>
  <dd class="_shortcuts-dd">Move selection and open it
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + r</code>
  <dd class="_shortcuts-dd">Reveal current page in sidebar
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + /</code>
  <dd class="_shortcuts-dd">Show search results again
</dl>
<h3 class="_shortcuts-title">Browsing</h3>
<dl class="_shortcuts-dl">
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">${navKey} + &larr;</code>
    <code class="_shortcut-code">${navKey} + &rarr;</code>
  <dd class="_shortcuts-dd">Go back/forward
  <dt class="_shortcuts-dt">
    ${arrowScroll ? '<code class="_shortcut-code">&darr;</code> <code class="_shortcut-code">&uarr;</code>' : '<code class="_shortcut-code">alt + &darr;</code> <code class="_shortcut-code">alt + &uarr;</code><br><code class="_shortcut-code">shift + &darr;</code> <code class="_shortcut-code">shift + &uarr;</code>'}
  <dd class="_shortcuts-dd">Scroll step by step<br><br>
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">space</code>
    <code class="_shortcut-code">shift + space</code>
  <dd class="_shortcuts-dd">Scroll screen by screen
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">${ctrlKey} + &uarr;</code>
    <code class="_shortcut-code">${ctrlKey} + &darr;</code>
  <dd class="_shortcuts-dd">Scroll to the top/bottom
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + f</code>
  <dd class="_shortcuts-dd">Focus first link in the content area<br>(press tab to focus the other links)
</dl>
<h3 class="_shortcuts-title">Studying</h3>
<dl class="_shortcuts-dl">
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + l</code>
  <dd class="_shortcuts-dd">Switch between Learn and Reference Mode
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + b</code>
  <dd class="_shortcuts-dd">Bookmark the page
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + n</code>
  <dd class="_shortcuts-dd">Write a note about the page, or save it
</dl>
<h3 class="_shortcuts-title">App</h3>
<dl class="_shortcuts-dl">
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">ctrl + ,</code>
  <dd class="_shortcuts-dd">Open preferences
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">esc</code>
  <dd class="_shortcuts-dd">Clear search field / reset UI
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">?</code>
  <dd class="_shortcuts-dd">Show this page
</dl>
<h3 class="_shortcuts-title">Miscellaneous</h3>
<dl class="_shortcuts-dl">
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + c</code>
  <dd class="_shortcuts-dd">Copy URL of original page
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + o</code>
  <dd class="_shortcuts-dd">Open original page
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + g</code>
  <dd class="_shortcuts-dd">Search on Google
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + s</code>
  <dd class="_shortcuts-dd">Search on Stack Overflow
  <dt class="_shortcuts-dt">
    <code class="_shortcut-code">alt + d</code>
  <dd class="_shortcuts-dd">Search on DuckDuckGo
</dl>
<p class="_note _note-green">
  <strong>Tip:</strong> If the cursor is no longer in the search field, press <code class="_label">/</code> or
  continue to type and it will refocus the search field and start showing new results.

<h2 class="_block-heading" id="aliases">Search Aliases</h2>
<div class="_aliases">
  <table>
    <tr>
      <th>Word
      <th>Alias
    ${aliases_one.map(
    ([key, value2]) => `<tr><td class="_code">${key}<td class="_code">${value2}`
  ).join("")}
  </table>
  <table>
    <tr>
      <th>Word
      <th>Alias
      ${aliases_two.map(
    ([key, value2]) => `<tr><td class="_code">${key}<td class="_code">${value2}`
  ).join("")}
  </table>
</div>
<p>Feel free to suggest new aliases on <a href="https://github.com/charanbalaji2005/charandocs/issues/new">GitHub</a>.`;
};

// assets/javascripts/templates/pages/library_tmpl.js
var library_tmpl_exports = {};
__export(library_tmpl_exports, {
  libraryPage: () => libraryPage
});
var day = (at) => at ? new Date(at).toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" }) : "";
var removeButton = (section2, id, name) => `<button type="button" class="_btn-link _library-remove" data-remove="${section2}" data-id="${$.escape(id)}" aria-label="Remove ${$.escape(name)}">Remove</button>`;
var pageRow = (section2, page2, extra = "") => `<li><a href="${$.escape(page2.path)}">${$.escape(page2.title)}</a> <small>${$.escape(page2.doc)}${page2.at ? ` &middot; ${day(page2.at)}` : ""}</small> ${removeButton(section2, page2.path, page2.title)}${extra}</li>`;
var newest = (pages) => pages.sort((a, b) => b.at - a.at);
var section = (id, title, rows, empty, clear) => `<h2 class="_block-heading" id="${id}">${title}${rows.length ? ` (${rows.length})` : ""}</h2>
${rows.length ? `<ul class="_library-list">${rows.join("")}</ul>${clear ? `<p><button type="button" class="_btn-link" data-remove="${clear}">Clear ${title.toLowerCase()}</button>` : ""}` : `<p class="_library-empty">${empty}`}`;
var snippetRow = (snippet) => `<li><a href="${$.escape(snippet.path)}">${$.escape(snippet.title)}</a> <small>${$.escape(snippet.doc)}</small> ${removeButton(
  "snippets",
  snippet.id,
  `code from ${snippet.title}`
)}<pre${/^[a-z]+$/.test(snippet.language) ? ` data-language="${snippet.language}"` : ""}>${$.escape(snippet.code)}</pre></li>`;
var libraryPage = ({ data, topics }) => {
  const progress = Object.values(data.progress);
  const done = topics.reduce((sum, topic) => sum + topic.done, 0);
  const total = topics.reduce((sum, topic) => sum + topic.total, 0);
  const hint = "Use the buttons at the top of any page.";
  return `<nav class="_toc" role="directory">
  <h3 class="_toc-title">My Library</h3>
  <ul class="_toc-list">
    <li><a href="#progress">Progress</a>
    <li><a href="#revise">To revise</a>
    <li><a href="#bookmarks">Bookmarks</a>
    <li><a href="#notes">Notes</a>
    <li><a href="#commands">Commands</a>
    <li><a href="#snippets">Snippets</a>
    <li><a href="#recent">Recent pages</a>
    <li><a href="#searches">Searches</a>
    <li><a href="#backup">Backup</a>
  </ul>
</nav>
<h1 class="_lined-heading">My Library</h1>
<p>Everything here is stored in this browser only. It works offline and needs no account.

<h2 class="_block-heading" id="progress">Progress</h2>
${total ? `<p>You have marked ${done} of ${total} Learn pages as understood.
<table class="_library-progress"><tr><th>Topic<th>Understood${topics.map(({ name, done: done2, total: total2 }) => `<tr><td>${$.escape(name)}<td><progress max="${total2}" value="${done2}" aria-label="${$.escape(name)}"></progress> ${done2} of ${total2}`).join("")}</table>` : '<p class="_library-empty">Enable the Learn documentation in the <a href="/settings">Preferences</a> to track your progress.'}
${section("revise", "To revise", newest(progress.filter((p) => p.status === "revise")).map((p) => pageRow("progress", p)), `No topics to revise. ${hint}`)}
${section("bookmarks", "Bookmarks", newest(Object.values(data.bookmarks)).map((p) => pageRow("bookmarks", p)), `No bookmarks yet. ${hint}`)}
${section(
    "notes",
    "Notes",
    newest(Object.values(data.notes)).map((n) => pageRow("notes", n, `<div class="_study-saved">${$.escape(
      /** @type {any} */
      n.text
    )}</div>`)),
    `No notes yet. ${hint}`
  )}
${section("commands", "Commands", data.snippets.filter((s) => s.kind === "command").map(snippetRow), "No saved commands yet. Point at a shell command on any page and select the bookmark icon.")}
${section("snippets", "Snippets", data.snippets.filter((s) => s.kind !== "command").map(snippetRow), "No saved code yet. Point at a code block on any page and select the bookmark icon.")}
${section("recent", "Recent pages", data.recent.map((p) => pageRow("recent", p)), "Pages you open appear here.", "recent")}
${section(
    "searches",
    "Searches",
    data.searches.map(
      ({ query: query2, at }) => `<li><a href="/#q=${encodeURIComponent(query2)}">${$.escape(query2)}</a> <small>${day(at)}</small> ${removeButton("searches", query2, query2)}</li>`
    ),
    "Searches that led you to a page appear here.",
    "searches"
  )}
<h2 class="_block-heading" id="backup">Backup</h2>
<p>Clearing your browser's site data deletes this library. Export it now and then, or to move it to another browser.
<p>
  <button type="button" class="_btn" data-action="export">Export library</button>
  <button type="button" class="_btn" data-action="export-notes">Export notes as Markdown</button>
  <label class="_btn _file-btn"><input type="file" name="import" accept=".json,application/json">Import library</label>
<p class="_library-message" role="status">
<p><button type="button" class="_btn-link _reset-btn" data-action="clear">Delete my library</button>`;
};

// assets/javascripts/templates/pages/offline_tmpl.js
var offline_tmpl_exports = {};
__export(offline_tmpl_exports, {
  backupError: () => backupError,
  backupExported: () => backupExported,
  backupImported: () => backupImported,
  backupProgress: () => backupProgress,
  offlineDoc: () => offlineDoc,
  offlinePage: () => offlinePage,
  persistenceError: () => persistenceError
});

// assets/javascripts/app/serviceworker.js
var AppServiceWorker = class extends Events {
  /** @returns {boolean} Whether the browser supports service workers and the build enables them. */
  static isEnabled() {
    return !!navigator.serviceWorker && config.service_worker_enabled;
  }
  /** Registers the worker and starts watching for updates. */
  constructor() {
    super();
    this.onStateChange = this.onStateChange.bind(this);
    this.registration = null;
    this.notifyUpdate = true;
    navigator.serviceWorker.register(config.service_worker_path, { scope: "/" }).then(
      (registration) => this.updateRegistration(registration),
      (error2) => console.error("Could not register service worker:", error2)
    );
  }
  /**
   * Checks for a new worker, notifying the user if one is ready.
   *
   * @returns {Promise<ServiceWorkerRegistration | void> | undefined}
   */
  update() {
    if (!this.registration) {
      return;
    }
    this.notifyUpdate = true;
    return this.registration.update().catch(() => {
    });
  }
  /**
   * Checks for a new worker without notifying the user.
   *
   * @returns {Promise<ServiceWorkerRegistration | void> | undefined}
   */
  updateInBackground() {
    if (!this.registration) {
      return;
    }
    this.notifyUpdate = false;
    return this.registration.update().catch(() => {
    });
  }
  /** @returns {Promise<void>} Resolves once the app has been rebooted onto the new worker. */
  reload() {
    return this.updateInBackground().then(() => app.reboot());
  }
  /** @param {ServiceWorkerRegistration} registration */
  updateRegistration(registration) {
    this.registration = registration;
    $.on(this.registration, "updatefound", () => this.onUpdateFound());
  }
  /** Watches the worker being installed, so that its readiness can be reported. */
  onUpdateFound() {
    if (this.installingRegistration) {
      $.off(this.installingRegistration, "statechange", this.onStateChange);
    }
    this.installingRegistration = this.registration.installing;
    $.on(this.installingRegistration, "statechange", this.onStateChange);
  }
  /** Reports readiness once the new worker is installed and one is already in control. */
  onStateChange() {
    if (this.installingRegistration && this.installingRegistration.state === "installed" && navigator.serviceWorker.controller) {
      this.installingRegistration = null;
      this.onUpdateReady();
    }
  }
  /** Emits `updateready`, unless the check was a background one. */
  onUpdateReady() {
    if (this.notifyUpdate) {
      this.trigger("updateready");
    }
  }
};

// assets/javascripts/templates/pages/offline_tmpl.js
var offlinePage = (docs, hasPersistence, isPersistent) => `<h1 class="_lined-heading">Offline Documentation</h1>

<div class="_docs-tools">
  <div class="_docs-options">
    <label title="Only enable this when bandwidth isn't a concern to you.">
      <input type="checkbox" name="autoInstall" value="1" ${app.settings.get("autoInstall") ? "checked" : ""}>Automatically install enabled documentation for offline use
    </label>
    <label>
      <input type="checkbox" name="autoUpdate" value="1" ${app.settings.get("manualUpdate") ? "" : "checked"}>Automatically install updates of offline documentation
    </label>
  </div>
  <div class="_docs-links">
    <button type="button" class="_btn-link" data-action-all="install" title="Download every enabled documentation for offline use">Install all</button><button type="button" class="_btn-link" data-action-all="update" title="Download the current version of every outdated documentation"><strong>Update all</strong></button><button type="button" class="_btn-link" data-action-all="uninstall" title="Delete the offline data of every installed documentation">Uninstall all</button><button type="button" class="_btn-link _show" data-export-docs title="Save the installed documentations to a file, to restore them later or on another computer">Export all</button><label class="_btn-link _file-btn _show" title="Restore documentations from a previously exported file">Import<input type="file" name="importDocs" accept="application/json,.json"></label>
  </div>
</div>

<div class="_table">
  <table class="_docs">
    <tr>
      <th>Documentation</th>
      <th class="_docs-size">Size</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
    ${docs}
  </table>
</div>
<div id="_offline-backup-status" role="status"></div>
<div id="_offline-persistence-note">
  ${offlinePersistenceNote(hasPersistence, isPersistent)}
</div>
<h2 class="_block-heading">Questions & Answers</h2>
<dl>
  <dt>How does this work?
  <dd>Each page is cached as a key-value pair in <a href="https://devdocs.io/dom/indexeddb_api">IndexedDB</a> (downloaded from a single file).<br>
      The index files are cached in IndexedDB as well, and the app itself by a <a href="https://devdocs.io/dom/service_worker_api/using_service_workers">Service Worker</a>.
  <dt>Can I close the tab/browser?
  <dd>${canICloseTheTab()}
  <dt>How do I move the documentations to another computer?
  <dd>Export them to a file using the buttons above, copy it over, and import it there. The other computer still needs to load CharanDocs once while online for the app itself to be cached.
  <dt>What if I don't update a documentation?
  <dd>You'll see outdated content and some pages will be missing or broken, because the rest of the app (including data for the search and sidebar) uses a different caching mechanism that's updated automatically.
  <dt>I found a bug, where do I report it?
  <dd>In the <a href="https://github.com/charanbalaji2005/charandocs/issues">issue tracker</a>. Thanks!
  <dt>How do I uninstall/reset the app?
  <dd>Click <a href="#" data-behavior="reset">here</a>.
  <dt>Why aren't all documentations listed above?
  <dd>You have to <a href="/settings">enable</a> them first.
</dl>`;
var backupProgress = (action, doc, i2, total) => `${action} ${doc.fullName}… (${i2}/${total})`;
var backupExported = (count) => `Exported ${count} ${pluralizeDocs(count)}.`;
var backupImported = function(result) {
  let html = `<strong>Imported ${result.docs.length} ${pluralizeDocs(
    result.docs.length
  )}.</strong>`;
  if (result.failed.length > 0) {
    html += ` Couldn't be stored: ${listSlugs(result.failed)}.`;
  }
  if (result.skipped.length > 0) {
    html += ` Not available anymore: ${listSlugs(result.skipped)}.`;
  }
  if (result.enabled > 0) {
    html += " Reloading…";
  }
  return html;
};
var backupError = function(reason) {
  switch (reason) {
    case "empty":
      return "<strong>No documentation is installed.</strong> Install one before exporting.";
    case "unknown":
      return "<strong>Nothing to import.</strong> This file doesn't contain any documentation that CharanDocs still offers.";
    case "version":
      return "<strong>This file was exported by a newer version of CharanDocs.</strong> Reload the app and try again.";
    default:
      return "<strong>The file you selected is invalid.</strong> Only files exported from this page can be imported.";
  }
};
var pluralizeDocs = (count) => count === 1 ? "documentation" : "documentations";
var listSlugs = (slugs2) => slugs2.map((slug) => $.escape(slug)).join(", ");
var persistenceError = function(exception) {
  const reason = exception ? `<code class="_label">${exception.name}: ${exception.message}</code>` : "Bookmark this site and try again.";
  return `<p class="_note _note-red"><strong>Persistent storage was denied by your browser.</strong> ${reason}`;
};
var offlinePersistenceNote = function(hasPersistence, isPersistent) {
  if (isPersistent) {
    return "";
  }
  let html = `<p class="_note"><strong>Note:</strong> your browser may delete CharanDocs's offline data if your computer is running low on disk space and you haven't used the app in a while.`;
  if (hasPersistence) {
    html += ' <button type="button" class="_btn-link _bold" data-enable-persistence>Enable persistent storage</button>.';
  } else {
    html += " Load this page before going offline to make sure the data is still there.";
  }
  return html;
};
var canICloseTheTab = function() {
  if (AppServiceWorker.isEnabled()) {
    return ' Yes! Even offline, you can open a new tab, go to <a href="/">${location.host}</a>, and everything will work as if you were online (provided you installed all the documentations you want to use beforehand). ';
  } else {
    let reason = "aren't available in your browser (or are disabled)";
    if (config.env !== "production") {
      reason = "are disabled in your development instance of CharanDocs (enable them by setting the <code>ENABLE_SERVICE_WORKER</code> environment variable to <code>true</code>)";
    }
    return ` No. Service Workers ${reason}, so loading <a href="/">${location2.host}</a> offline won't work.<br>
The current tab will continue to function even when you go offline (provided you installed all the documentations beforehand). `;
  }
};
var offlineDoc = function(doc, status) {
  const outdated = doc.isOutdated(status);
  let html = `<tr data-slug="${doc.slug}"${outdated ? ' class="_highlight"' : ""}>
  <td class="_docs-name _icon-${doc.icon}">${doc.fullName}</td>
  <td class="_docs-size">${Math.ceil(doc.db_size / 1e5) / 10}&nbsp;<small>MB</small></td>`;
  html += !(status && status.installed) ? `<td>-</td>
<td><button type="button" class="_btn-link" data-action="install">Install</button></td>` : outdated ? `<td><strong>Outdated</strong></td>
<td><button type="button" class="_btn-link _bold" data-action="update">Update</button> &bull; <button type="button" class="_btn-link" data-action="uninstall">Uninstall</button> &bull; <button type="button" class="_btn-link" data-action="export">Export</button></td>` : `<td>Up&#8209;to&#8209;date</td>
<td><button type="button" class="_btn-link" data-action="uninstall">Uninstall</button> &bull; <button type="button" class="_btn-link" data-action="export">Export</button></td>`;
  return html + "</tr>";
};

// tmp/static/root_tmpl.js
var root_tmpl_exports = {};
__export(root_tmpl_exports, {
  androidWarning: () => androidWarning,
  intro: () => intro,
  mobileIntro: () => mobileIntro,
  splash: () => splash
});
var splash = '<div class="_splash-title">CharanDocs</div>';
var intro = `<div class="_intro"><div class="_intro-message">
  <a href="#" class="_intro-hide" data-hide-intro>Stop showing this message</a>
  <h2 class="_intro-title">Welcome!</h2>
  <p>CharanDocs combines simple explanations and official API documentations in a fast, organized, and searchable interface.
     Here's what you should know before you start:
  <ol class="_intro-list">
    <li>Open the <a href="/settings">Preferences</a> to enable more docs and customize the UI.
    <li>Ask a question in the search box, such as <a href="/#q=how does a hashmap work">how does a hashmap work</a>. Your bookmarks and notes are in <a href="/library">My Library</a>.
    <li>You don't have to use your mouse &mdash; see the list of <a href="/help#shortcuts">keyboard shortcuts</a> or press <a href="/help#shortcuts"><kbd>?</kbd></a>.
    <li>The search supports fuzzy matching (e.g. "bgcp" brings up "background-clip").
    <li>To search a specific documentation, type its name (or an abbr.), then Tab.
    <li>To read a documentation without a connection, store it under <a href=/offline>Offline Data</a>.
    <li>CharanDocs is <a href="https://github.com/charanbalaji2005/charandocs">open source</a> and based on <a href="https://github.com/freeCodeCamp/devdocs">DevDocs</a>.
    <li>And if you're new to coding, check out <a href="https://www.freecodecamp.org/">freeCodeCamp's open source curriculum</a>.
  </ol>
  <p>Happy coding!
</div></div>`;
var mobileIntro = `<div class="_mobile-intro">
  <h2 class="_intro-title">Welcome!</h2>
  <p>CharanDocs combines simple explanations and official API documentations in a fast, organized, and searchable interface.
     Here's what you should know before you start:
  <ol class="_intro-list">
    <li>Pick your docs in the <a href="/settings">Preferences</a>.
    <li>The search supports fuzzy matching.
    <li>To search a specific documentation, type its name (or an abbr.), then Space.
    <li>Ask questions in the search box. Your bookmarks and notes are in <a href="/library">My Library</a>.
    <li>CharanDocs is <a href="https://github.com/charanbalaji2005/charandocs">open source</a> and based on DevDocs.
  </ol>
  <p>Happy coding!
  <a class="_intro-hide" data-hide-intro>Stop showing this message</a>
</div>`;
var androidWarning = '<div class="_mobile-intro">\n  <h2 class="_intro-title">Hi there</h2>\n  <p>CharanDocs is running inside an Android WebView. Some features may not work properly.\n  <p>To install CharanDocs on your phone, open it in Chrome and select "Add to home screen" in the menu.\n</div>';

// assets/javascripts/templates/pages/settings_tmpl.js
var settings_tmpl_exports = {};
__export(settings_tmpl_exports, {
  settingsPage: () => settingsPage
});
var themeOption = ({ label, value: value2 }, settings) => `<label class="_settings-label _theme-label">
  <input type="radio" name="theme" value="${value2}"${settings.theme === value2 ? " checked" : ""}>
  ${label}
</label>`;
var settingsPage = (settings) => `<h1 class="_lined-heading">Preferences</h1>

<div class="_settings-fieldset">
  <h2 class="_settings-legend">Theme:</h2>
  <div class="_settings-inputs">
    ${settings.autoSupported ? themeOption(
  {
    label: "Automatic <small>Matches system setting</small>",
    value: "auto"
  },
  settings
) : ""}
    ${themeOption({ label: "Light", value: "default" }, settings)}
    ${themeOption({ label: "Dark", value: "dark" }, settings)}
  </div>
</div>

<div class="_settings-fieldset">
  <h2 class="_settings-legend">Reading:</h2>
  <div class="_settings-inputs">
    <label class="_settings-label _theme-label">
      <input type="radio" name="readingMode" value="learn"${settings.readingMode === "reference" ? "" : " checked"}>
      Learn Mode <small>Open the simple explanation when there is one</small>
    </label>
    <label class="_settings-label _theme-label">
      <input type="radio" name="readingMode" value="reference"${settings.readingMode === "reference" ? " checked" : ""}>
      Reference Mode <small>Open the official documentation</small>
    </label>
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="layout" value="_study-hidden"${settings["_study-hidden"] ? " checked" : ""}>Hide the reading mode bar and the save buttons on pages
    </label>
  </div>
</div>

<div class="_settings-fieldset">
  <h2 class="_settings-legend">Fonts:</h2>
  <div class="_settings-inputs">
    <label class="_settings-label">
      <input type="text" form="settings" name="baseFont" placeholder="system-ui, sans-serif" value="${$.escape(
  String(settings.baseFont || "")
)}"> Text font
    </label>
    <label class="_settings-label">
      <input type="text" form="settings" name="monoFont" placeholder="ui-monospace, monospace" value="${$.escape(
  String(settings.monoFont || "")
)}"> Code font
      <small>Any font installed on your device, as a CSS font-family list. Leave empty for the default.</small>
    </label>
  </div>
</div>

<div class="_settings-fieldset">
  <h2 class="_settings-legend">General:</h2>

  <div class="_settings-inputs">
    <label class="_settings-label _setting-max-width">
      <input type="checkbox" form="settings" name="layout" value="_max-width"${settings["_max-width"] ? " checked" : ""}>Enable fixed-width layout
    </label>
    <label class="_settings-label _setting-text-justify-hyphenate">
      <input type="checkbox" form="settings" name="layout" value="_text-justify-hyphenate"${settings["_text-justify-hyphenate"] ? " checked" : ""}>Enable justified layout and automatic hyphenation
    </label>
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="layout" value="_toc-hidden"${settings["_toc-hidden"] ? " checked" : ""}>Hide the table of contents on long pages
    </label>
    <label class="_settings-label _hide-on-mobile">
      <input type="checkbox" form="settings" name="layout" value="_sidebar-hidden"${settings["_sidebar-hidden"] ? " checked" : ""}>Automatically hide and show the sidebar
      <small>Tip: drag the edge of the sidebar to resize it.</small>
    </label>
    <label class="_settings-label _hide-on-mobile">
      <input type="checkbox" form="settings" name="noAutofocus" value="_no-autofocus"${settings.noAutofocus ? " checked" : ""}>Disable autofocus of search input
    </label>
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="autoLatestVersion" value="_auto-latest-version"${settings.autoLatestVersion ? " checked" : ""}>Automatically switch to the latest version of a documentation
      <small>With this checked, enabling e.g. CMake 3.9 switches to CMake 3.10 once it becomes available.</small>
    </label>
    <label class="_settings-label _hide-in-development">
      <input type="checkbox" form="settings" name="analyticsConsent"${settings.analyticsConsent ? " checked" : ""}>Enable tracking cookies
      <small>With this checked, we enable Google Analytics and Gauges to collect anonymous traffic information.</small>
    </label>
    <label class="_settings-label _hide-on-mobile">
      <input type="checkbox" form="settings" name="noDocSpecificIcon"${settings.noDocSpecificIcon ? " checked" : ""}>Disable Language-specific Doc Favicons
      <small>With this checked, we will display the default CharanDocs icon for all pages.</small>
    </label>
    <label class="_settings-label">
      <input type="number" step="1" form="settings" name="listPageSize" min="0" value="${settings.listPageSize}"> Number of entries shown in the sidebar before &ldquo;Show more&hellip;&rdquo;
      <small>0 shows all entries.</small>
    </label>
  </div>
</div>

<div class="_settings-fieldset _hide-on-mobile">
  <h2 class="_settings-legend">Scrolling:</h2>

  <div class="_settings-inputs">
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="smoothScroll" value="1"${settings.smoothScroll ? " checked" : ""}>Use smooth scrolling
    </label>
    <label class="_settings-label _setting-native-scrollbar">
      <input type="checkbox" form="settings" name="layout" value="_native-scrollbars"${settings["_native-scrollbars"] ? " checked" : ""}>Use native scrollbars
    </label>
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="arrowScroll" value="1"${settings.arrowScroll ? " checked" : ""}>Use arrow keys to scroll the main content area
      <small>With this checked, use <code class="_label">shift</code> + <code class="_label">&uarr;</code><code class="_label">&darr;</code><code class="_label">&larr;</code><code class="_label">&rarr;</code> to navigate the sidebar.</small>
    </label>
    <label class="_settings-label">
      <input type="checkbox" form="settings" name="spaceScroll" value="1"${settings.spaceScroll ? " checked" : ""}>Use spacebar to scroll during search
    </label>
    <label class="_settings-label">
      <input type="number" step="0.1" form="settings" name="spaceTimeout" min="0" max="5" value="${settings.spaceTimeout}"> Delay until you can scroll by pressing space
      <small>Time in seconds</small>
    </label>
  </div>
</div>

<div class="_settings-fieldset">
  <h2 class="_settings-legend">Custom CSS:</h2>

  <div class="_settings-inputs">
    <label class="_settings-label">
      <textarea form="settings" name="customCss" class="_settings-css" rows="6" spellcheck="false" placeholder="._content { font-size: 1.125em; }">${$.escape(
  String(settings.customCss || "")
)}</textarea>
      <small>Applied on top of CharanDocs' own styles.</small>
    </label>
  </div>
</div>

<p class="_hide-on-mobile">
  <button type="button" class="_btn" data-action="export">Export</button>
  <label class="_btn _file-btn"><input type="file" form="settings" name="import" accept=".json">Import</label>

<p>
  <button type="button" class="_btn-link _reset-btn" data-behavior="reset">Reset preferences and offline data</button>`;

// assets/javascripts/templates/pages/type_tmpl.js
var type_tmpl_exports = {};
__export(type_tmpl_exports, {
  typePage: () => typePage,
  typePageEntry: () => typePageEntry
});
var typePage = (type) => {
  return ` <h1>${type.doc.fullName} / ${type.name}</h1>
<ul class="_entry-list">${render(
    "typePageEntry",
    type.entries()
  )}</ul> `;
};
var typePageEntry = (entry) => {
  return `<li><a href="${entry.fullPath()}">${$.escape(entry.name)}</a></li>`;
};

// assets/javascripts/templates/path_tmpl.js
var path_tmpl_exports = {};
__export(path_tmpl_exports, {
  path: () => path
});
var path = function(doc, type, entry) {
  const arrow2 = '<svg class="_path-arrow"><use xlink:href="#icon-dir"/></svg>';
  let html = `<a href="${doc.fullPath()}" class="_path-item _icon-${doc.icon}">${doc.fullName}</a>`;
  if (type) {
    html += `${arrow2}<a href="${type.fullPath()}" class="_path-item">${type.name}</a>`;
  }
  if (entry) {
    html += `${arrow2}<span class="_path-item">${$.escape(entry.name)}</span>`;
  }
  return html;
};

// assets/javascripts/templates/sidebar_tmpl.js
var sidebar_tmpl_exports = {};
__export(sidebar_tmpl_exports, {
  docPickerHeader: () => docPickerHeader,
  docPickerNote: () => docPickerNote,
  sidebarDisabled: () => sidebarDisabled,
  sidebarDisabledList: () => sidebarDisabledList,
  sidebarDisabledVersionedDoc: () => sidebarDisabledVersionedDoc,
  sidebarDoc: () => sidebarDoc,
  sidebarEntry: () => sidebarEntry,
  sidebarLabel: () => sidebarLabel,
  sidebarNoResults: () => sidebarNoResults,
  sidebarPageLink: () => sidebarPageLink,
  sidebarResult: () => sidebarResult,
  sidebarType: () => sidebarType,
  sidebarVersionedDoc: () => sidebarVersionedDoc
});
var arrow = '<svg class="_list-arrow"><use xlink:href="#icon-dir"/></svg>';
var sidebarDoc = function(doc, options) {
  if (options == null) {
    options = {};
  }
  let link = `<a href="${doc.fullPath()}" class="_list-item _icon-${doc.icon} `;
  link += options.disabled ? "_list-disabled" : "_list-dir";
  link += `" data-slug="${doc.slug}" title="${doc.fullName}" tabindex="-1">`;
  if (options.disabled) {
    link += `<span class="_list-enable" data-enable="${doc.slug}">Enable</span>`;
  } else {
    link += arrow;
  }
  if (doc.release) {
    link += `<span class="_list-count">${doc.release}</span>`;
  }
  link += `<span class="_list-text">${doc.name}`;
  if (options.fullName || options.disabled && doc.version) {
    link += ` ${doc.version}`;
  }
  return link + "</span></a>";
};
var sidebarType = (type) => `<a href="${type.fullPath()}" class="_list-item _list-dir" data-slug="${type.slug}" tabindex="-1">${arrow}<span class="_list-count">${type.count}</span><span class="_list-text">${$.escape(type.name)}</span></a>`;
var sidebarEntry = (entry) => `<a href="${entry.fullPath()}" class="_list-item _list-hover" tabindex="-1">${$.escape(
  entry.name
)}</a>`;
var sidebarResult = function(entry) {
  let addons = entry.isIndex() && app.disabledDocs.contains(entry.doc) ? `<span class="_list-enable" data-enable="${entry.doc.slug}">Enable</span>` : '<span class="_list-reveal" data-reset-list title="Reveal in list"></span>';
  const level = entry.doc.learn && learn.pageFor(entry)?.difficulty;
  if (level) {
    addons += `<span class="_list-count">${level}</span>`;
  }
  if (entry.doc.version && !entry.isIndex()) {
    addons += `<span class="_list-count">${entry.doc.short_version}</span>`;
  }
  return `<a href="${entry.fullPath()}" class="_list-item _list-hover _list-result _icon-${entry.doc.icon}" tabindex="-1">${addons}<span class="_list-text">${$.escape(
    entry.name
  )}</span></a>`;
};
var sidebarNoResults = function() {
  let html = ' <div class="_list-note">No results. Try fewer words, or <a href="/learn/" class="_list-note-link">browse the Learn pages</a>.</div> ';
  if (!app.isSingleDoc() && !app.disabledDocs.isEmpty()) {
    html += `<div class="_list-note">Note: documentations must be <a href="/settings" class="_list-note-link">enabled</a> to appear in the search.</div>`;
  }
  return html;
};
var sidebarPageLink = (count) => `<span role="link" class="_list-item _list-pagelink">Show more… (${count})</span>`;
var sidebarLabel = function(doc, options) {
  if (options == null) {
    options = {};
  }
  let label = '<label class="_list-item';
  if (!doc.version) {
    label += ` _icon-${doc.icon}`;
  }
  label += `"><input type="checkbox" name="${doc.slug}" class="_list-checkbox" `;
  if (options.checked) {
    label += "checked";
  }
  return label + `><span class="_list-text">${doc.fullName}</span></label>`;
};
var sidebarVersionedDoc = function(doc, versions, options) {
  if (options == null) {
    options = {};
  }
  let html = `<div class="_list-item _list-dir _list-rdir _icon-${doc.icon}`;
  if (options.open) {
    html += " open";
  }
  return html + `" tabindex="0">${arrow}${doc.name}</div><div class="_list _list-sub">${versions}</div>`;
};
var sidebarDisabled = (options) => `<h6 class="_list-title">${arrow}Disabled (${options.count}) <a href="/settings" class="_list-title-link" tabindex="-1">Customize</a></h6>`;
var sidebarDisabledList = (html) => `<div class="_disabled-list">${html}</div>`;
var sidebarDisabledVersionedDoc = (doc, versions) => `<a class="_list-item _list-dir _icon-${doc.icon} _list-disabled" data-slug="${doc.slug_without_version}" tabindex="-1">${arrow}${doc.name}</a><div class="_list _list-sub">${versions}</div>`;
var docPickerHeader = '<div class="_list-picker-head"><span>Documentation</span> <label title="Enable all">Enable <input type="checkbox" class="_list-picker-all"></label><input type="search" class="_list-picker-filter" placeholder="Filter…" aria-label="Filter documentation"></div>';
var docPickerNote = `<div class="_list-note">Tip: for faster and better search results, select only the docs you need.</div>
<a href="https://github.com/charanbalaji2005/charandocs/issues" class="_list-link" target="_blank" rel="noopener">Request new documentation</a>`;

// assets/javascripts/templates/study_tmpl.js
var study_tmpl_exports = {};
__export(study_tmpl_exports, {
  studyBar: () => studyBar
});
var tool = (action, label, pressed, title) => `<button type="button" class="_study-tool${pressed ? " active" : ""}" data-study="${action}" aria-pressed="${pressed}" title="${title}">${label}</button>`;
var studyBar = (state) => {
  const learnable = state.isLearn || state.hasLearn;
  const missing = state.hasIndex && state.preferred && !learnable ? '<span class="_study-status">No Learn page for this topic yet. Showing the official reference.</span>' : "";
  const external = state.isLearn && state.reference?.external;
  return `<div class="_study-bar">
  <span class="_study-modes" role="group" aria-label="Reading mode"><button type="button" class="_study-mode${state.isLearn ? " active" : ""}" data-study="learn" aria-pressed="${state.isLearn}"${learnable ? "" : " disabled"} title="Simple explanation with examples (alt + l)">Learn</button><button type="button" class="_study-mode${state.isLearn ? "" : " active"}" data-study="reference" aria-pressed="${!state.isLearn}"${state.reference ? "" : " disabled"} title="${external ? "Opens the official website: these docs are not enabled here" : "Official documentation (alt + l)"}">Reference${external ? " &#8599;" : ""}</button></span>
  ${missing}
  <span class="_study-tools">${tool("bookmark", state.bookmarked ? "Bookmarked" : "Bookmark", state.bookmarked, "Keep this page in My Library (alt + b)")}${tool("note", state.note ? "Edit note" : "Add note", !!state.note, "Write a note about this page (alt + n)")}${tool("understood", "Understood", state.status === "understood", "Mark this topic as understood")}${tool("revise", "Revise", state.status === "revise", "Mark this topic for revision")}</span>
</div>
${state.note ? `<div class="_study-saved">${$.escape(state.note)}</div>` : ""}
<div class="_study-note" hidden>
  <textarea rows="5" aria-label="Your note about this page" placeholder="Write what you want to remember.">${$.escape(state.note || "")}</textarea>
  <p><button type="button" class="_btn" data-study="save-note">Save note</button> <small>Kept in this browser. Empty it to delete the note.</small></p>
  <p class="_note _note-red _study-problem" hidden>The note couldn't be saved: this browser is blocking storage or is out of space. Copy your text before leaving the page.
</div>`;
};

// assets/javascripts/templates/tip_tmpl.js
var tip_tmpl_exports = {};
__export(tip_tmpl_exports, {
  tipKeyNav: () => tipKeyNav
});
var tipKeyNav = () => `<p class="_notif-text">
  <strong>ProTip</strong>
  <span class="_notif-info">(click to dismiss)</span>
<p class="_notif-text">
  Hit ${app.settings.get("arrowScroll") ? '<code class="_label">shift</code> +' : ""} <code class="_label">&darr;</code> <code class="_label">&uarr;</code> <code class="_label">&larr;</code> <code class="_label">&rarr;</code> to navigate the sidebar.<br>
  Hit <code class="_label">space / shift space</code>${app.settings.get("arrowScroll") ? ' or <code class="_label">&darr;/&uarr;</code>' : ', <code class="_label">alt &darr;/&uarr;</code> or <code class="_label">shift &darr;/&uarr;</code>'} to scroll the page.
<p class="_notif-text">
  <a href="/help#shortcuts" class="_notif-link">See all keyboard shortcuts</a>`;

// assets/javascripts/templates/base.js
var templates = {
  ...error_tmpl_exports,
  ...notice_tmpl_exports,
  ...notif_tmpl_exports,
  ...about_tmpl_exports,
  ...help_tmpl_exports,
  newsList,
  newsPage,
  ...library_tmpl_exports,
  ...offline_tmpl_exports,
  ...root_tmpl_exports,
  ...settings_tmpl_exports,
  ...type_tmpl_exports,
  ...path_tmpl_exports,
  ...sidebar_tmpl_exports,
  ...study_tmpl_exports,
  ...tip_tmpl_exports
};
function render(name, value2, ...args) {
  const template = templates[name];
  if (Array.isArray(value2) && typeof template === "function") {
    let result = "";
    for (var val of value2) {
      result += template(val, ...args);
    }
    return result;
  } else if (typeof template === "function") {
    return template(value2, ...args);
  } else {
    return template;
  }
}

// assets/javascripts/views/view.js
var View = class extends Events {
  /**
   * The element the view is bound to.
   *
   * A view can also bind to the document (see views/layout/document.js); such
   * a view reaches for `document` directly rather than through `el`.
   *
   * @type {HTMLElement}
   */
  el;
  /** @param {HTMLElement} [el] The element to bind to. Built from the statics when absent. */
  constructor(el) {
    super();
    if (el instanceof HTMLElement) {
      this.el = el;
    }
    this.setupElement();
    if (this.el.className) {
      this.originalClassName = this.el.className;
    }
    if (this.statics().className) {
      this.resetClass();
    }
    this.refreshElements();
    const self = (
      /** @type {{ init?: () => void }} */
      this
    );
    if (typeof self.init === "function") {
      self.init();
      this.refreshElements();
    }
  }
  /**
   * The subclass's static configuration. `this.constructor` is typed as a bare
   * `Function`, so it needs narrowing before the statics can be read.
   *
   * @returns {ViewStatics}
   */
  statics() {
    return (
      /** @type {ViewStatics} */
      this.constructor
    );
  }
  /** Finds or builds the element, and applies the static attributes to it. */
  setupElement() {
    const statics = this.statics();
    if (this.el == null) {
      this.el = typeof statics.el === "string" ? $(statics.el) : statics.el ? (
        // A view may bind to the document; see the note on `el`.
        /** @type {HTMLElement} */
        /** @type {unknown} */
        statics.el
      ) : document.createElement(statics.tagName || "div");
    }
    if (statics.attributes) {
      for (var key in statics.attributes) {
        var value2 = statics.attributes[key];
        this.el.setAttribute(key, value2);
      }
    }
  }
  /** Re-resolves the static `elements` selectors onto instance properties. */
  refreshElements() {
    const statics = this.statics();
    if (statics.elements) {
      for (var name in statics.elements) {
        var selector = statics.elements[name];
        elementSlots(this)[name] = this.find(selector);
      }
    }
  }
  /** @param {string} name */
  addClass(name) {
    this.el.classList.add(name);
  }
  /** @param {string} name */
  removeClass(name) {
    this.el.classList.remove(name);
  }
  /** @param {string} name */
  toggleClass(name) {
    this.el.classList.toggle(name);
  }
  /**
   * @param {string} name
   * @returns {boolean}
   */
  hasClass(name) {
    return this.el.classList.contains(name);
  }
  /** Restores the element's original classes, then reapplies the static ones. */
  resetClass() {
    this.el.className = this.originalClassName || "";
    const { className } = this.statics();
    if (className) {
      for (var name of Array.from(className.split(" "))) {
        this.addClass(name);
      }
    }
  }
  /**
   * @param {string} selector
   * @returns {HTMLElement} The first match inside the view, or `undefined`.
   */
  find(selector) {
    return $(selector, this.el);
  }
  /**
   * @param {string} selector
   * @returns {NodeListOf<HTMLElement>} Every match inside the view.
   */
  findAll(selector) {
    return $$(selector, this.el);
  }
  /**
   * @param {string} name
   * @returns {HTMLElement | undefined} The first match.
   */
  findByClass(name) {
    return this.findAllByClass(name)[0];
  }
  /**
   * @param {string} name
   * @returns {HTMLElement | undefined} The last match.
   */
  findLastByClass(name) {
    const all = this.findAllByClass(name);
    return all[all.length - 1];
  }
  /**
   * @param {string} name
   * @returns {HTMLCollectionOf<HTMLElement>} A live collection.
   */
  findAllByClass(name) {
    return (
      /** @type {HTMLCollectionOf<HTMLElement>} */
      this.el.getElementsByClassName(name)
    );
  }
  /**
   * @param {string} tag
   * @returns {HTMLElement | undefined} The first match.
   */
  findByTag(tag) {
    return this.findAllByTag(tag)[0];
  }
  /**
   * @param {string} tag
   * @returns {HTMLElement | undefined} The last match.
   */
  findLastByTag(tag) {
    const all = this.findAllByTag(tag);
    return all[all.length - 1];
  }
  /**
   * @param {string} tag
   * @returns {HTMLCollectionOf<HTMLElement>} A live collection.
   */
  findAllByTag(tag) {
    return (
      /** @type {HTMLCollectionOf<HTMLElement>} */
      this.el.getElementsByTagName(tag)
    );
  }
  /** @param {ViewContent} value */
  append(value2) {
    $.append(this.el, contentOf(value2));
  }
  /** @param {View | HTMLElement} value The element or view to append this one to. */
  appendTo(value2) {
    $.append(nodeOf(value2), this.el);
  }
  /** @param {ViewContent} value */
  prepend(value2) {
    $.prepend(this.el, contentOf(value2));
  }
  /** @param {View | HTMLElement} value The element or view to prepend this one to. */
  prependTo(value2) {
    $.prepend(nodeOf(value2), this.el);
  }
  /** @param {ViewContent} value Inserted before this view. */
  before(value2) {
    $.before(this.el, contentOf(value2));
  }
  /** @param {ViewContent} value Inserted after this view. */
  after(value2) {
    $.after(this.el, contentOf(value2));
  }
  /** @param {View | HTMLElement} value The element or view to detach. */
  remove(value2) {
    $.remove(nodeOf(value2));
  }
  /** Removes every child, then re-resolves the `elements` statics. */
  empty() {
    $.empty(this.el);
    this.refreshElements();
  }
  /**
   * Replaces the view's contents.
   *
   * @param {ViewContent} value
   */
  html(value2) {
    this.empty();
    this.append(value2);
  }
  /**
   * Renders one of `app.templates`.
   *
   * @param {string} name
   * @param {...unknown} args The template's own arguments.
   * @returns {string}
   */
  tmpl(name, ...args) {
    return render(name, ...args);
  }
  /**
   * Runs `fn` bound to the view, later.
   *
   * @param {Function} fn
   * @param {...unknown} args Arguments for `fn`, optionally followed by a delay in milliseconds.
   * @returns {ReturnType<typeof setTimeout>} The timeout handle.
   */
  delay(fn, ...args) {
    const last = args[args.length - 1];
    const delay = typeof last === "number" ? (
      /** @type {number} */
      args.pop()
    ) : 0;
    return setTimeout(fn.bind(this, ...args), delay);
  }
  /**
   * @param {string} event One or more event names, separated by spaces.
   * @param {(event: unknown) => void} callback
   */
  onDOM(event, callback) {
    $.on(this.el, event, callback);
  }
  /**
   * @param {string} event One or more event names, separated by spaces.
   * @param {(event: unknown) => void} callback
   */
  offDOM(event, callback) {
    $.off(this.el, event, callback);
  }
  /** Binds the DOM events, routes and shortcuts named in the statics. */
  bindEvents() {
    let method, name;
    const statics = this.statics();
    if (statics.events) {
      for (name in statics.events) {
        method = statics.events[name];
        handlerSlots(this)[method] = handlerSlots(this)[method].bind(this);
        this.onDOM(name, handlerSlots(this)[method]);
      }
    }
    if (statics.routes) {
      for (name in statics.routes) {
        method = statics.routes[name];
        handlerSlots(this)[method] = handlerSlots(this)[method].bind(this);
        app.router.on(name, handlerSlots(this)[method]);
      }
    }
    if (statics.shortcuts) {
      for (name in statics.shortcuts) {
        method = statics.shortcuts[name];
        handlerSlots(this)[method] = handlerSlots(this)[method].bind(this);
        app.shortcuts.on(name, handlerSlots(this)[method]);
      }
    }
  }
  /** Unbinds what `bindEvents` bound. */
  unbindEvents() {
    let method, name;
    const statics = this.statics();
    if (statics.events) {
      for (name in statics.events) {
        method = statics.events[name];
        this.offDOM(name, handlerSlots(this)[method]);
      }
    }
    if (statics.routes) {
      for (name in statics.routes) {
        method = statics.routes[name];
        app.router.off(name, handlerSlots(this)[method]);
      }
    }
    if (statics.shortcuts) {
      for (name in statics.shortcuts) {
        method = statics.shortcuts[name];
        app.shortcuts.off(name, handlerSlots(this)[method]);
      }
    }
  }
  /**
   * Registers a view to be activated and deactivated along with this one.
   *
   * @param {unknown} view
   * @returns {number} The number of subviews.
   */
  addSubview(view) {
    return (this.subviews || (this.subviews = [])).push(view);
  }
  /**
   * Binds the view's events, and its subviews'. Does nothing if already active.
   *
   * @returns {boolean | void} `true` when it went from inactive to active.
   */
  activate() {
    if (this.activated) {
      return;
    }
    this.bindEvents();
    if (this.subviews) {
      for (var view of Array.from(this.subviews)) {
        view.activate();
      }
    }
    this.activated = true;
    return true;
  }
  /**
   * Unbinds the view's events, and its subviews'. Does nothing if not active.
   *
   * @returns {boolean | void} `true` when it went from active to inactive.
   */
  deactivate() {
    if (!this.activated) {
      return;
    }
    this.unbindEvents();
    if (this.subviews) {
      for (var view of Array.from(this.subviews)) {
        view.deactivate();
      }
    }
    this.activated = false;
    return true;
  }
  /** Deactivates the view and takes its element out of the document. */
  detach() {
    this.deactivate();
    $.remove(this.el);
  }
};
var elementSlots = (view) => (
  /** @type {Record<string, unknown>} */
  /** @type {unknown} */
  view
);
var handlerSlots = (view) => (
  /** @type {Record<string, (...args: unknown[]) => void>} */
  /** @type {unknown} */
  view
);
var contentOf = (value2) => value2 instanceof View ? value2.el : value2;
var nodeOf = (value2) => value2 instanceof View ? value2.el : value2;

// assets/javascripts/views/misc/notif.js
var Notif = class _Notif extends View {
  static className = "_notif";
  static activeClass = "_in";
  static attributes = { role: "alert" };
  static defaultOptions = { autoHide: 15e3 };
  static events = { click: "onClick" };
  /**
   * @param {string} [type] Names the template to render. Omitted by the
   *   subclasses that render their own body.
   * @param {NotifOptions} [options]
   */
  constructor(type, options) {
    super();
    this.type = type;
    this.options = { ...this.statics().defaultOptions, ...options || {} };
    this.init0();
    this.refreshElements();
  }
  /** Called by the constructor once `options` is set. Shows the notification. */
  init0() {
    this.show();
  }
  /** Renders and shows it, or restarts the auto-hide timer if already up. */
  show() {
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = this.delay(this.hide, this.options.autoHide);
    } else {
      this.render();
      this.position();
      this.activate();
      this.appendTo(document.body);
      this.el.offsetWidth;
      this.addClass(this.statics().activeClass);
      if (this.options.autoHide) {
        this.timeout = this.delay(this.hide, this.options.autoHide);
      }
    }
  }
  /** Takes it back off the page. */
  hide() {
    clearTimeout(this.timeout);
    this.timeout = null;
    this.detach();
  }
  /** Renders the template named by the type. */
  render() {
    this.html(this.tmpl(`notif${this.type}`));
  }
  /** Stacks it below whichever notification is already up. */
  position() {
    const notifications = $$(`.${_Notif.className}`);
    if (notifications.length) {
      const lastNotif = notifications[notifications.length - 1];
      this.el.style.top = lastNotif.offsetTop + lastNotif.offsetHeight + 16 + "px";
    }
  }
  /**
   * Dismisses on click, unless the click was on a link or on something with
   * a behavior of its own.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    if (event.which !== 1) {
      return;
    }
    const target = $.eventTarget(event);
    if (target.hasAttribute("data-behavior")) {
      return;
    }
    if (target.tagName !== "A" || target.classList.contains("_notif-close")) {
      $.stopEvent(event);
      this.hide();
    }
  }
};

// assets/javascripts/lib/page.js
var running = false;
var currentState = null;
var callbacks = [];
var page = (
  /** @type {PageFn & PageHelpers} */
  /** @type {PageFn} */
  (function(value2, fn) {
    if (typeof value2 === "function") {
      page(
        "*",
        /** @type {PageCallback} */
        value2
      );
    } else if (typeof fn === "function") {
      const route = new Route(
        /** @type {string | RegExp | string[]} */
        value2
      );
      callbacks.push(route.middleware(fn));
    } else if (typeof value2 === "string") {
      page.show(
        value2,
        /** @type {PageState} */
        fn
      );
    } else {
      page.start(value2);
    }
  })
);
page.start = function(options) {
  if (options == null) {
    options = {};
  }
  if (!running) {
    running = true;
    if ("scrollRestoration" in history2) {
      history2.scrollRestoration = "manual";
    }
    addEventListener("popstate", onHistoryPopState);
    addEventListener("click", onDocumentClick);
    page.replace(currentPath(), null, null, true);
  }
};
page.stop = function() {
  if (running) {
    running = false;
    removeEventListener("click", onDocumentClick);
    removeEventListener("popstate", onHistoryPopState);
  }
};
page.show = function(path2, state) {
  if (path2 === currentState?.path) {
    return;
  }
  const context = new Context(path2, state);
  const previousState = currentState;
  currentState = context.state;
  const res = page.dispatch(context);
  if (res) {
    currentState = previousState;
    location2.assign(res);
  } else {
    context.pushState();
    updateCanonicalLink();
    track();
  }
  return context;
};
page.replace = function(path2, state, skipDispatch, init) {
  let result;
  let context = new Context(path2, state || currentState);
  context.init = init;
  currentState = context.state;
  if (!skipDispatch) {
    result = page.dispatch(context);
  }
  if (result) {
    context = new Context(result);
    context.init = init;
    currentState = context.state;
    page.dispatch(context);
  }
  context.replaceState();
  updateCanonicalLink();
  if (!skipDispatch) {
    track();
  }
  return context;
};
page.dispatch = function(context) {
  let i2 = 0;
  const next = function() {
    let fn = callbacks[i2++];
    return (
      /** @type {string | undefined} */
      fn?.(context, next)
    );
  };
  return next();
};
page.canGoBack = () => !Context.isInitialState(currentState);
page.canGoForward = () => !Context.isLastState(currentState);
var currentPath = () => location2.pathname + location2.search + location2.hash;
var Context = class _Context {
  /**
   * The number of states created so far; also the ID of the next state.
   */
  static stateId = 0;
  /**
   * The session ID to apply across all contexts.
   */
  static sessionId = Date.now();
  /**
   * The path the document was loaded with.
   */
  static initialPath = currentPath();
  /**
   * Whether the state is the first of the session.
   *
   * @param {PageState} state
   * @returns {boolean}
   */
  static isInitialState(state) {
    return state.id === 0;
  }
  /**
   * Whether the state is the most recent one created.
   *
   * @param {PageState} state
   * @returns {boolean}
   */
  static isLastState(state) {
    return state.id === _Context.stateId - 1;
  }
  /**
   * Whether a popstate is the browser restoring the path the document loaded with.
   *
   * @param {PageState} state
   * @returns {boolean}
   */
  static isInitialPopState(state) {
    return state.path === _Context.initialPath && _Context.stateId === 1;
  }
  /**
   * Whether the state was created by this page load.
   *
   * @param {PageState} state
   * @returns {boolean}
   */
  static isSameSession(state) {
    return state.sessionId === _Context.sessionId;
  }
  /**
   * Whether this context is the one the document was loaded with, rather than
   * a later navigation. Set by `page.replace`.
   *
   * @type {boolean | undefined}
   */
  init;
  /**
   * The route's captured parameters, by name for named ones and by position
   * for the rest. Set by `Route#middleware` when the route matches.
   *
   * @type {RouteParams}
   */
  params;
  /**
   * The models the route resolved the path to, set by app/router.js.
   *
   * @type {Doc}
   */
  doc;
  /** @type {Entry} */
  entry;
  /** @type {Type} */
  type;
  /** The static page the route resolved to, if any. @type {string | undefined} */
  page;
  /** The query string, without the leading `?`. @type {string | undefined} */
  query;
  /** The hash fragment, without the leading `#`. @type {string | undefined} */
  hash;
  /**
   * @param {string} [path] Defaults to `"/"`.
   * @param {PageState} [state]
   */
  constructor(path2, state) {
    if (path2 == null) {
      path2 = "/";
    }
    this.path = path2;
    if (state == null) {
      state = {};
    }
    this.state = state;
    this.pathname = this.path.replace(
      /(?:\?([^#]*))?(?:#(.*))?$/,
      (_, query2, hash) => {
        this.query = query2;
        this.hash = hash;
        return "";
      }
    );
    if (this.state.id == null) {
      this.state.id = _Context.stateId++;
    }
    if (this.state.sessionId == null) {
      this.state.sessionId = _Context.sessionId;
    }
    this.state.path = this.path;
  }
  /** Adds a history entry for this context. */
  pushState() {
    history2.pushState(this.state, "", this.path);
  }
  /** Replaces the current history entry with this context. */
  replaceState() {
    try {
      history2.replaceState(this.state, "", this.path);
    } catch (error2) {
    }
  }
};
var Route = class {
  /**
   * @param {string | RegExp | string[]} path
   * @param {object} [options] Unused; kept for call-site compatibility.
   */
  constructor(path2, options) {
    this.path = path2;
    if (options == null) {
      options = {};
    }
    this.keys = [];
    this.regexp = pathToRegexp(this.path, this.keys);
  }
  /**
   * Wraps `fn` so that it only runs when the route matches.
   *
   * @param {PageCallback} fn
   * @returns {PageCallback}
   */
  middleware(fn) {
    return (context, next) => {
      const params = (
        /** @type {RouteParams} */
        /** @type {unknown} */
        []
      );
      if (this.match(context.pathname, params)) {
        context.params = params;
        return fn(context, next);
      } else {
        return next();
      }
    };
  }
  /**
   * @param {string} path
   * @param {RouteParams} params Filled in with the captured parameters.
   * @returns {boolean | undefined} `undefined` when the route doesn't match.
   */
  match(path2, params) {
    const matchData = this.regexp.exec(path2);
    if (!matchData) {
      return;
    }
    const iterable = matchData.slice(1);
    for (let i2 = 0; i2 < iterable.length; i2++) {
      var key = this.keys[i2];
      var value2 = iterable[i2];
      if (typeof value2 === "string") {
        value2 = decodeURIComponent(value2);
      }
      if (key) {
        params[key.name] = value2;
      } else {
        params.push(value2);
      }
    }
    return true;
  }
};
var pathToRegexp = function(path2, keys) {
  if (path2 instanceof RegExp) {
    return path2;
  }
  if (path2 instanceof Array) {
    path2 = `(${path2.join("|")})`;
  }
  path2 = path2.replace(/\/\(/g, "(?:/").replace(
    /(\/)?(\.)?:(\w+)(?:(\(.*?\)))?(\?)?/g,
    (_, slash, format, key, capture, optional) => {
      if (slash == null) {
        slash = "";
      }
      if (format == null) {
        format = "";
      }
      keys.push({ name: key, optional: !!optional });
      let str = optional ? "" : slash;
      str += "(?:";
      if (optional) {
        str += slash;
      }
      str += format;
      str += capture || (format ? "([^/.]+?)" : "([^/]+?)");
      str += ")";
      if (optional) {
        str += optional;
      }
      return str;
    }
  ).replace(/([\/.])/g, "\\$1").replace(/\*/g, "(.*)");
  return new RegExp(`^${path2}$`);
};
var onHistoryPopState = function(event) {
  if (!event.state || Context.isInitialPopState(event.state)) {
    return;
  }
  if (Context.isSameSession(event.state)) {
    page.replace(event.state.path, event.state);
  } else {
    location2.reload();
  }
};
var onDocumentClick = function(event) {
  try {
    if (event.which !== 1 || event.metaKey || event.ctrlKey || event.shiftKey || event.defaultPrevented) {
      return;
    }
  } catch (error2) {
    return;
  }
  let el = $.eventTarget(event);
  while (el && !(el.tagName === "A" || el.tagName === "a")) {
    el = el.parentElement;
  }
  if (!el) return;
  const link = (
    /** @type {{ href: string | SVGAnimatedString, target: string | SVGAnimatedString }} */
    /** @type {unknown} */
    el
  );
  let href = link.href instanceof SVGAnimatedString ? new URL(link.href.baseVal, location2.href).href : new URL(el.getAttribute("href") || "", location2.href).href;
  let target = link.target instanceof SVGAnimatedString ? link.target.baseVal : link.target;
  if (!target && isSameOrigin(href)) {
    event.preventDefault();
    let parsedHref = new URL(href);
    let path2 = parsedHref.pathname + parsedHref.search + parsedHref.hash;
    path2 = path2.replace(/^\/\/+/, "/");
    page.show(path2);
  }
};
var isSameOrigin = (url) => url.startsWith(`${location2.protocol}//${location2.hostname}`);
var canonicalLink = null;
var updateCanonicalLink = function() {
  if (!canonicalLink) {
    canonicalLink = document.head.querySelector('link[rel="canonical"]');
  }
  return canonicalLink.setAttribute(
    "href",
    `https://${location2.host}${location2.pathname}`
  );
};
var trackers = [];
page.track = function(fn) {
  trackers.push(fn);
};
var track = function() {
  if (config.env !== "production") {
    return;
  }
  if (navigator.doNotTrack === "1") {
    return;
  }
  if (navigator.globalPrivacyControl) {
    return;
  }
  const consentGiven = settingsStore.get("analyticsConsent");
  if (consentGiven === 1) {
    for (var tracker of trackers) {
      tracker.call(void 0);
    }
  } else if (consentGiven === void 0 && !consentAsked()) {
    new Notif("AnalyticsConsent", { autoHide: null });
  }
};
var consentAsked = function() {
  try {
    if (sessionStorage.getItem(SettingsStore.ASKED_KEY)) {
      return true;
    }
    sessionStorage.setItem(SettingsStore.ASKED_KEY, "1");
  } catch (error2) {
  }
  return false;
};
var resetAnalytics = function() {
  for (var cookie of document.cookie.split(/;\s?/)) {
    var name = cookie.split("=")[0];
    if (name[0] === "_" && name[1] !== "_") {
      expireCookie(name);
    }
  }
};

// assets/javascripts/app/router.js
var Router = class _Router extends Events {
  static routes = [
    ["*", "before"],
    ["/", "root"],
    ["/settings", "settings"],
    ["/offline", "offline"],
    ["/about", "about"],
    ["/news", "news"],
    ["/help", "help"],
    ["/library", "library"],
    ["/:doc-:type/", "type"],
    ["/:doc/", "doc"],
    ["/:doc/:path(*)", "entry"],
    ["*", "notFound"]
  ];
  /** Registers every route with `page` and normalizes the initial path. */
  constructor() {
    super();
    for (var [path2, method] of _Router.routes) {
      page(path2, this[method].bind(this));
    }
    this.setInitialPath();
  }
  /** Begins routing, dispatching the current path. */
  start() {
    page.start();
  }
  /** @param {string} path */
  show(path2) {
    page.show(path2);
  }
  /**
   * Navigates without leaving a history entry behind.
   *
   * @param {string} path
   */
  replace(path2) {
    page.replace(path2);
  }
  /**
   * Emits the route's event, then `after`.
   *
   * @param {string} name
   */
  triggerRoute(name) {
    this.trigger(name, this.context);
    this.trigger("after", name, this.context);
  }
  /**
   * @param {Context} context
   * @param {() => unknown} next
   * @returns {unknown} A path to redirect to, or nothing when the route handled it.
   */
  before(context, next) {
    const previousContext = this.context;
    this.context = context;
    this.trigger("before", context);
    const res = next();
    if (res) {
      this.context = previousContext;
      return res;
    } else {
      return;
    }
  }
  /**
   * @param {Context} context
   * @param {() => unknown} next
   * @returns {unknown} A path to redirect to, or nothing when the route handled it.
   */
  doc(context, next) {
    let doc;
    if (doc = app.docs.findBySlug(context.params.doc) || app.disabledDocs.findBySlug(context.params.doc)) {
      context.doc = doc;
      context.entry = doc.toEntry();
      this.triggerRoute("entry");
      return;
    } else {
      return next();
    }
  }
  /**
   * @param {Context} context
   * @param {() => unknown} next
   * @returns {unknown} A path to redirect to, or nothing when the route handled it.
   */
  type(context, next) {
    const doc = app.docs.findBySlug(context.params.doc);
    const type = doc?.types?.findBy("slug", context.params.type);
    if (type) {
      context.doc = doc;
      context.type = type;
      this.triggerRoute("type");
      return;
    } else {
      return next();
    }
  }
  /**
   * @param {Context} context
   * @param {() => unknown} next
   * @returns {unknown} A path to redirect to, or nothing when the route handled it.
   */
  entry(context, next) {
    const doc = app.docs.findBySlug(context.params.doc);
    if (!doc) {
      return next();
    }
    let { path: path2 } = context.params;
    const { hash } = context;
    let entry = doc.findEntryByPathAndHash(path2, hash);
    if (entry) {
      const learnPath = learn.redirectFor(entry, hash);
      if (learnPath) {
        return learnPath;
      }
      context.doc = doc;
      context.entry = entry;
      this.triggerRoute("entry");
      return;
    } else if (path2.slice(-6) === "/index") {
      path2 = path2.substr(0, path2.length - 6);
      entry = doc.findEntryByPathAndHash(path2, hash);
      if (entry) {
        return entry.fullPath();
      }
    } else {
      path2 = `${path2}/index`;
      entry = doc.findEntryByPathAndHash(path2, hash);
      if (entry) {
        return entry.fullPath();
      }
    }
    return next();
  }
  /** @returns {string | undefined} */
  root() {
    if (app.isSingleDoc()) {
      return "/";
    }
    this.triggerRoute("root");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  settings(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    this.triggerRoute("settings");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  offline(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    this.triggerRoute("offline");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  about(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    context.page = "about";
    this.triggerRoute("page");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  news(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    context.page = "news";
    this.triggerRoute("page");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  help(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    context.page = "help";
    this.triggerRoute("page");
  }
  /**
   * @param {Context} context
   * @returns {string | undefined} A redirect to the hash form when in single-doc mode.
   */
  library(context) {
    if (app.isSingleDoc()) {
      return `/#/${context.path}`;
    }
    this.triggerRoute("library");
  }
  /** @param {unknown} context */
  notFound(context) {
    this.triggerRoute("notFound");
  }
  /** @returns {boolean} Whether the current page is the doc or app index. */
  isIndex() {
    return this.context?.path === "/" || app.isSingleDoc() && this.context?.entry?.isIndex();
  }
  /** @returns {boolean} */
  isSettings() {
    return this.context?.path === "/settings";
  }
  /**
   * Normalizes the path the document was loaded with, and follows the
   * `#/path` form that single-doc mode redirects through.
   */
  setInitialPath() {
    let path2 = location2.pathname.replace(/^\/{2,}/g, "/");
    if (path2 !== location2.pathname) {
      page.replace(path2 + location2.search + location2.hash, null, true);
    }
    if (location2.pathname === "/") {
      if (path2 = this.getInitialPathFromHash()) {
        page.replace(path2 + location2.search, null, true);
      }
    }
  }
  /** @returns {string | undefined} The path encoded in the hash, if there is one. */
  getInitialPathFromHash() {
    try {
      return new RegExp("#/(.+)").exec(decodeURIComponent(location2.hash))?.[1];
    } catch (error2) {
    }
  }
  /**
   * Replaces the hash without dispatching a route.
   *
   * @param {string} [hash] Including the leading `#`.
   */
  replaceHash(hash) {
    page.replace(
      location2.pathname + location2.search + (hash || ""),
      null,
      true
    );
  }
};

// assets/javascripts/app/settings.js
var Settings = class _Settings {
  static PREFERENCE_KEYS = [
    "hideDisabled",
    "hideIntro",
    "manualUpdate",
    "fastScroll",
    "arrowScroll",
    "analyticsConsent",
    "docs",
    "dark",
    // legacy
    "theme",
    "layout",
    "size",
    "tips",
    "noAutofocus",
    "autoInstall",
    "autoLatestVersion",
    "spaceScroll",
    "spaceTimeout",
    "noDocSpecificIcon",
    "listPageSize",
    "baseFont",
    "monoFont",
    "customCss",
    "tocCollapsed",
    "readingMode"
  ];
  static INTERNAL_KEYS = ["count", "schema", "version", "news", "learnInstalled"];
  static FONTS = (
    /** @type {const} */
    ["baseFont", "monoFont"]
  );
  static LAYOUTS = [
    "_max-width",
    "_sidebar-hidden",
    "_native-scrollbars",
    "_text-justify-hyphenate",
    "_toc-hidden",
    "_study-hidden"
  ];
  /** @type {Record<string, string | number | boolean>} */
  static defaults = {
    count: 0,
    hideDisabled: false,
    hideIntro: false,
    news: 0,
    manualUpdate: false,
    schema: 1,
    analyticsConsent: false,
    theme: "auto",
    spaceScroll: 1,
    spaceTimeout: 0.5,
    noDocSpecificIcon: false,
    autoLatestVersion: false,
    listPageSize: config.max_results,
    tocCollapsed: false,
    readingMode: "learn"
  };
  /** Opens the store and starts following the system colour scheme. */
  constructor() {
    this.store = settingsStore;
    this.cache = {};
    this.autoSupported = window.matchMedia("(prefers-color-scheme)").media !== "not all";
    if (this.autoSupported) {
      this.darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
      this.darkModeQuery.addListener(() => this.setTheme(this.get("theme")));
    }
  }
  /**
   * Reads a setting, falling back to its default. Cached after the first read.
   *
   * @template {keyof SettingsValues} K
   * @param {K} key
   * @returns {SettingsValues[K]}
   */
  get(key) {
    const cache = (
      /** @type {Record<string, unknown>} */
      this.cache
    );
    const cast = (value2) => (
      /** @type {SettingsValues[K]} */
      value2
    );
    let left;
    if (cache.hasOwnProperty(key)) {
      return cast(cache[key]);
    }
    cache[key] = (left = this.store.get(key)) != null ? left : _Settings.defaults[key];
    if (key === "theme" && cache[key] === "auto" && !this.darkModeQuery) {
      return cast(cache[key] = "default");
    } else {
      return cast(cache[key]);
    }
  }
  /**
   * @template {keyof SettingsValues} K
   * @param {K} key
   * @param {SettingsValues[K]} value
   */
  set(key, value2) {
    this.store.set(
      key,
      /** @type {string | number | boolean} */
      value2
    );
    delete /** @type {Record<string, unknown>} */
    this.cache[key];
    if (key === "theme") {
      this.setTheme(
        /** @type {string} */
        value2
      );
    }
  }
  /** @param {string} key */
  del(key) {
    this.store.del(key);
    delete /** @type {Record<string, unknown>} */
    this.cache[key];
  }
  /** @returns {boolean | undefined} Whether the user has ever chosen a set of docs. */
  hasDocs() {
    try {
      return !!this.store.get("docs");
    } catch (error2) {
    }
  }
  /** @returns {string[]} The enabled doc slugs, or the defaults. */
  getDocs() {
    return (
      /** @type {string | undefined} */
      this.store.get("docs")?.split("/") || config.default_docs
    );
  }
  /** @param {string[]} docs */
  setDocs(docs) {
    this.set("docs", docs.join("/"));
  }
  /** @returns {string[]} The tips the user has already been shown. */
  getTips() {
    return (
      /** @type {string | undefined} */
      this.store.get("tips")?.split("/") || []
    );
  }
  /** @param {string[]} tips */
  setTips(tips) {
    this.set("tips", tips.join("/"));
  }
  /**
   * Applies a layout class and remembers it.
   *
   * @param {string} name One of `LAYOUTS`.
   * @param {boolean} enable
   */
  setLayout(name, enable) {
    this.toggleLayout(name, enable);
    const layout = (
      /** @type {string} */
      (this.store.get("layout") || "").split(" ")
    );
    $.arrayDelete(layout, "");
    if (enable) {
      if (!layout.includes(name)) {
        layout.push(name);
      }
    } else {
      $.arrayDelete(layout, name);
    }
    if (layout.length > 0) {
      this.set("layout", layout.join(" "));
    } else {
      this.del("layout");
    }
  }
  /**
   * @param {string} name
   * @returns {boolean}
   */
  hasLayout(name) {
    const layout = (
      /** @type {string} */
      (this.store.get("layout") || "").split(" ")
    );
    return layout.includes(name);
  }
  /** @param {number} value The sidebar width, in pixels. */
  setSize(value2) {
    this.set("size", value2);
  }
  /** @returns {Record<string, string>} Every stored setting, unparsed. */
  dump() {
    return this.store.dump();
  }
  /** @returns {Record<string, string>} The user's preferences, without the app's own bookkeeping. */
  export() {
    const data = this.dump();
    for (var key of _Settings.INTERNAL_KEYS) {
      delete data[key];
    }
    return data;
  }
  /**
   * Replaces the user's preferences with `data`, dropping any it omits.
   *
   * @param {Record<string, unknown>} data
   */
  import(data) {
    let key, value2;
    const object = this.export();
    for (key in object) {
      value2 = object[key];
      if (!data.hasOwnProperty(key)) {
        this.del(key);
      }
    }
    for (key in data) {
      value2 = data[key];
      if (_Settings.PREFERENCE_KEYS.includes(key)) {
        this.set(key, value2);
      }
    }
  }
  /** Clears every setting. */
  reset() {
    this.store.reset();
    this.cache = {};
  }
  /** Applies the stored theme and layout to the document. Runs before the first paint. */
  initLayout() {
    if (this.get("dark") === 1) {
      this.set("theme", "dark");
      this.del("dark");
    }
    this.setTheme(this.get("theme"));
    for (var layout of _Settings.LAYOUTS) {
      this.toggleLayout(layout, this.hasLayout(layout));
    }
    for (var font of _Settings.FONTS) {
      this.applyFont(font);
    }
    this.applyCustomCss();
    this.initSidebarWidth();
  }
  /** @param {string} value A stylesheet; empty to remove it. */
  setCustomCss(value2) {
    if (value2.trim()) {
      this.set("customCss", value2);
    } else {
      this.del("customCss");
    }
    this.applyCustomCss();
  }
  /** Puts the stored stylesheet after the app's, so that it wins. */
  applyCustomCss() {
    let style = document.getElementById("custom-css");
    const value2 = this.get("customCss");
    if (!value2) {
      style?.remove();
      return;
    }
    if (!style) {
      style = document.createElement("style");
      style.id = "custom-css";
      document.head.append(style);
    }
    style.textContent = value2;
  }
  /**
   * Stores a font and applies it.
   *
   * @param {"baseFont" | "monoFont"} key
   * @param {string} value A CSS font family list; empty for the default.
   */
  setFont(key, value2) {
    value2 = value2.trim();
    if (value2) {
      this.set(key, value2);
    } else {
      this.del(key);
    }
    this.applyFont(key);
  }
  /**
   * Overrides the stylesheet's font with the stored one, if any.
   *
   * @param {"baseFont" | "monoFont"} key
   */
  applyFont(key) {
    const value2 = this.get(key);
    const { style } = document.documentElement;
    if (value2) {
      style.setProperty(`--${key}`, value2);
    } else {
      style.removeProperty(`--${key}`);
    }
  }
  /** @param {string} theme `"auto"`, `"dark"` or `"default"`. */
  setTheme(theme) {
    if (theme === "auto") {
      theme = this.darkModeQuery.matches ? "dark" : "default";
    }
    const { classList } = document.documentElement;
    classList.remove("_theme-default", "_theme-dark");
    classList.add("_theme-" + theme);
    this.updateColorMeta();
  }
  /** Points the `theme-color` meta at the header colour of the current theme. */
  updateColorMeta() {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--headerBackground").trim();
    $("meta[name=theme-color]").setAttribute("content", color);
  }
  /**
   * @param {string} layout
   * @param {boolean} enable
   */
  toggleLayout(layout, enable) {
    const { classList } = document.body;
    if (layout !== "_sidebar-hidden" || !app.router?.isSettings) {
      classList.toggle(layout, enable);
    }
    classList.toggle("_overlay-scrollbars", $.overlayScrollbarsEnabled());
  }
  /** Applies the stored sidebar width. */
  initSidebarWidth() {
    const size = this.get("size");
    if (size) {
      document.documentElement.style.setProperty("--sidebarWidth", size + "px");
    }
  }
};

// assets/javascripts/app/shortcuts.js
var ARROW_KEYS = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"];
var ALPHANUMERIC_KEY = /^[\p{L}\p{N}]$/u;
var LETTER_KEY = /^\p{L}$/u;
var Shortcuts = class extends Events {
  /** Starts listening for key events. */
  constructor() {
    super();
    this.onKeydown = this.onKeydown.bind(this);
    this.onKeypress = this.onKeypress.bind(this);
    this.isMac = $.isMac();
    this.start();
  }
  /** Begins listening for key events. */
  start() {
    $.on(document, "keydown", this.onKeydown);
    $.on(document, "keypress", this.onKeypress);
  }
  /** Stops listening for key events. */
  stop() {
    $.off(document, "keydown", this.onKeydown);
    $.off(document, "keypress", this.onKeypress);
  }
  /** @returns {boolean} Whether the arrow keys scroll rather than move the selection. */
  swapArrowKeysBehavior() {
    return !!app.settings.get("arrowScroll");
  }
  /** @returns {number} How far space scrolls, as a fraction of the viewport. */
  spaceScroll() {
    return app.settings.get("spaceScroll");
  }
  /** Shows the key-navigation tip, once. */
  showTip() {
    app.showTip("KeyNav");
    return this.showTip = null;
  }
  /** @returns {number | string} How long after typing space stops scrolling, in seconds. */
  spaceTimeout() {
    return app.settings.get("spaceTimeout");
  }
  /** @param {ShortcutEvent} event */
  onKeydown(event) {
    const result = (() => {
      if (event.ctrlKey || event.metaKey) {
        if (!event.altKey) {
          if (event.shiftKey) {
            return this.handleKeydownSuperShiftEvent(event);
          } else {
            return this.handleKeydownSuperEvent(event);
          }
        }
      } else if (event.shiftKey) {
        if (!event.altKey) {
          return this.handleKeydownShiftEvent(event);
        }
      } else if (event.altKey) {
        return this.handleKeydownAltEvent(event);
      } else {
        return this.handleKeydownEvent(event);
      }
    })();
    if (result === false) {
      event.preventDefault();
    }
  }
  /** @param {ShortcutEvent} event */
  onKeypress(event) {
    if (event.key === "?" && document.activeElement.tagName === "INPUT") {
      return;
    }
    if (!event.ctrlKey && !event.metaKey) {
      const result = this.handleKeypressEvent(event);
      if (result === false) {
        event.preventDefault();
      }
    }
  }
  /**
   * @param {ShortcutEvent} event
   * @param {boolean} [_force]
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeydownEvent(event, _force) {
    if (!_force && ARROW_KEYS.includes(event.key) && this.swapArrowKeysBehavior()) {
      return this.handleKeydownAltEvent(event, true);
    }
    if (!event.target.form && ALPHANUMERIC_KEY.test(event.key)) {
      this.trigger("typing");
      return;
    }
    switch (event.key) {
      case "Backspace":
        if (!event.target.form) {
          return this.trigger("typing");
        }
        break;
      case "Enter":
        return this.trigger("enter");
      case "Escape":
        this.trigger("escape");
        return false;
      case " ":
        if (event.target.type === "search" && this.spaceScroll() && !awaitsMoreWords(event.target.value) && (!this.lastKeypress || this.lastKeypress < Date.now() - Number(this.spaceTimeout()) * 1e3)) {
          this.trigger("pageDown");
          return false;
        }
        break;
      case "PageUp":
        return this.trigger("pageUp");
      case "PageDown":
        return this.trigger("pageDown");
      case "End":
        if (!event.target.form) {
          return this.trigger("pageBottom");
        }
        break;
      case "Home":
        if (!event.target.form) {
          return this.trigger("pageTop");
        }
        break;
      case "ArrowLeft":
        if (!event.target.value) {
          return this.trigger("left");
        }
        break;
      case "ArrowUp":
        this.trigger("up");
        if (typeof this.showTip === "function") {
          this.showTip();
        }
        return false;
      case "ArrowRight":
        if (!event.target.value) {
          return this.trigger("right");
        }
        break;
      case "ArrowDown":
        this.trigger("down");
        if (typeof this.showTip === "function") {
          this.showTip();
        }
        return false;
      case "/":
        if (!event.target.form) {
          this.trigger("typing");
          return false;
        }
        break;
    }
  }
  /**
   * Handles Ctrl/Cmd chords.
   *
   * @param {ShortcutEvent} event
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeydownSuperEvent(event) {
    switch (event.key) {
      case "Enter":
        return this.trigger("superEnter");
      case "ArrowLeft":
        if (this.isMac) {
          this.trigger("superLeft");
          return false;
        }
        break;
      case "ArrowUp":
        this.trigger("pageTop");
        return false;
      case "ArrowRight":
        if (this.isMac) {
          this.trigger("superRight");
          return false;
        }
        break;
      case "ArrowDown":
        this.trigger("pageBottom");
        return false;
      case ",":
        this.trigger("preferences");
        return false;
    }
  }
  /**
   * Handles Ctrl/Cmd + Shift chords.
   *
   * @param {ShortcutEvent} event
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeydownSuperShiftEvent(event) {
    switch (event.key) {
      case "ArrowUp":
        this.trigger("superShiftUp");
        return false;
      case "ArrowDown":
        this.trigger("superShiftDown");
        return false;
    }
  }
  /**
   * @param {ShortcutEvent} event
   * @param {boolean} [_force]
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeydownShiftEvent(event, _force) {
    if (!_force && ARROW_KEYS.includes(event.key) && this.swapArrowKeysBehavior()) {
      return this.handleKeydownEvent(event, true);
    }
    if (!event.target.form && LETTER_KEY.test(event.key)) {
      this.trigger("typing");
      return;
    }
    switch (event.key) {
      case " ":
        this.trigger("pageUp");
        return false;
      case "ArrowUp":
        if (!getSelection()?.toString()) {
          this.trigger("altUp");
          return false;
        }
        break;
      case "ArrowDown":
        if (!getSelection()?.toString()) {
          this.trigger("altDown");
          return false;
        }
        break;
    }
  }
  /**
   * @param {ShortcutEvent} event
   * @param {boolean} [_force]
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeydownAltEvent(event, _force) {
    if (!_force && ARROW_KEYS.includes(event.key) && this.swapArrowKeysBehavior()) {
      return this.handleKeydownEvent(event, true);
    }
    switch (event.key) {
      case "Tab":
        return this.trigger("altRight", event);
      case "ArrowLeft":
        if (!this.isMac) {
          this.trigger("superLeft");
          return false;
        }
        break;
      case "ArrowUp":
        this.trigger("altUp");
        return false;
      case "ArrowRight":
        if (!this.isMac) {
          this.trigger("superRight");
          return false;
        }
        break;
      case "ArrowDown":
        this.trigger("altDown");
        return false;
    }
    switch (event.code) {
      case "KeyB":
        this.trigger("altB");
        return false;
      case "KeyC":
        this.trigger("altC");
        return false;
      case "KeyD":
        this.trigger("altD");
        return false;
      case "KeyF":
        return this.trigger("altF", event);
      case "KeyG":
        this.trigger("altG");
        return false;
      case "KeyL":
        this.trigger("altL");
        return false;
      case "KeyN":
        this.trigger("altN");
        return false;
      case "KeyO":
        this.trigger("altO");
        return false;
      case "KeyR":
        this.trigger("altR");
        return false;
      case "KeyS":
        this.trigger("altS");
        return false;
      case "Slash":
        this.trigger("altSlash");
        return false;
    }
  }
  /**
   * @param {ShortcutEvent} event
   * @returns {unknown} `false` to swallow the event; anything else lets it through.
   */
  handleKeypressEvent(event) {
    if (event.key === "?" && !event.target.value) {
      this.trigger("help");
      return false;
    } else {
      return this.lastKeypress = Date.now();
    }
  }
};

// assets/javascripts/app/update_checker.js
var UpdateChecker = class {
  /** Starts watching for new builds and checks the docs once. */
  constructor() {
    this.lastCheck = Date.now();
    $.on(window, "focus", () => this.onFocus());
    if (app.serviceWorker) {
      app.serviceWorker.on("updateready", () => this.onUpdateReady());
    }
    setTimeout(() => this.checkDocs(), 0);
  }
  /**
   * Checks whether a new build of the app is available, by asking the service
   * worker to update or, without one, by re-requesting the app bundle.
   */
  check() {
    if (app.serviceWorker) {
      app.serviceWorker.update();
    } else {
      ajax({
        url: $('script[src*="application"]').getAttribute("src"),
        dataType: "application/javascript",
        error: (_, xhr) => {
          if (xhr.status === 404) {
            return this.onUpdateReady();
          }
        }
      });
    }
  }
  /** Offers the user a reload. */
  onUpdateReady() {
    new Notif("UpdateReady", { autoHide: null });
  }
  /** Updates the installed docs, or offers to when updates are manual. */
  checkDocs() {
    if (!app.settings.get("manualUpdate")) {
      app.docs.updateInBackground();
    } else {
      app.docs.checkForUpdates((i2) => {
        if (i2 > 0) {
          return this.onDocsUpdateReady();
        }
      });
    }
  }
  /** Offers the user a doc update. */
  onDocsUpdateReady() {
    new Notif("UpdateDocs", { autoHide: null });
  }
  /** Re-checks when the tab is focused, at most every six hours. */
  onFocus() {
    if (Date.now() - this.lastCheck > 216e5) {
      this.lastCheck = Date.now();
      this.check();
    }
  }
};

// assets/javascripts/models/model.js
var Model = class {
  /** @param {Record<string, unknown>} [attributes] */
  constructor(attributes) {
    for (var key in attributes) {
      var value2 = attributes[key];
      this[key] = value2;
    }
  }
};

// assets/javascripts/collections/collection.js
var Collection = class _Collection {
  /** @param {unknown[]} [objects] Models, attribute objects, or other collections. */
  constructor(objects) {
    if (objects == null) {
      objects = [];
    }
    this.reset(objects);
  }
  /**
   * The model class this collection holds. Implemented by the subclass.
   *
   * @returns {new (attributes?: Record<string, unknown>) => T}
   */
  model() {
    throw new Error(`${this.constructor.name} doesn't declare a model`);
  }
  /**
   * Replaces the contents.
   *
   * @param {unknown[]} [objects]
   */
  reset(objects) {
    if (objects == null) {
      objects = [];
    }
    this.models = [];
    for (var object of objects) {
      this.add(
        /** @type {T} */
        object
      );
    }
  }
  /**
   * Appends a model, an array of them, another collection's models, or an
   * attribute object to build a model from.
   *
   * @param {T | T[] | Collection<T> | Record<string, unknown>} object
   */
  add(object) {
    if (object instanceof Model) {
      this.models.push(object);
    } else if (object instanceof Array) {
      for (var obj of object) {
        this.add(obj);
      }
    } else if (object instanceof _Collection) {
      this.models.push(...object.all() || []);
    } else {
      this.models.push(new (this.model())(object));
    }
  }
  /**
   * @param {T} model
   */
  remove(model) {
    this.models.splice(this.models.indexOf(model), 1);
  }
  /** @returns {number} */
  size() {
    return this.models.length;
  }
  /** @returns {boolean} */
  isEmpty() {
    return this.models.length === 0;
  }
  /**
   * @param {(model: T) => void} fn
   */
  each(fn) {
    for (var model of this.models) {
      fn(model);
    }
  }
  /**
   * The underlying array, not a copy.
   *
   * @returns {T[]}
   */
  all() {
    return this.models;
  }
  /**
   * @param {T} model
   * @returns {boolean}
   */
  contains(model) {
    return this.models.includes(model);
  }
  /**
   * @param {string} attr
   * @param {unknown} value
   * @returns {T | undefined}
   */
  findBy(attr, value2) {
    return this.models.find((model) => model[attr] === value2);
  }
  /**
   * @param {string} attr
   * @param {unknown} value
   * @returns {T[]}
   */
  findAllBy(attr, value2) {
    return this.models.filter((model) => model[attr] === value2);
  }
  /**
   * @param {string} attr
   * @param {unknown} value
   * @returns {number}
   */
  countAllBy(attr, value2) {
    let i2 = 0;
    for (var model of this.models) {
      if (model[attr] === value2) {
        i2 += 1;
      }
    }
    return i2;
  }
};

// assets/javascripts/app/searcher.js
var i;
var index;
var lastIndex;
var matcher;
var matchIndex;
var matchLength;
var queryLength;
var score;
var separators;
var value;
var valueLength;
var SEPARATOR = ".";
var query = queryLength = value = valueLength = matcher = // current match function
index = // position of the query in the string being matched
lastIndex = // last position of the query in the string being matched
matchIndex = matchLength = score = // score for the current match
separators = // counter
i = null;
function exactMatch() {
  index = value.indexOf(query);
  if (!(index >= 0)) {
    return;
  }
  lastIndex = value.lastIndexOf(query);
  if (index !== lastIndex) {
    return Math.max(
      scoreExactMatch(),
      (index = lastIndex) && scoreExactMatch() || 0
    );
  } else {
    return scoreExactMatch();
  }
}
function scoreExactMatch() {
  score = 100 - (valueLength - queryLength);
  if (index > 0) {
    if (value.charAt(index - 1) === SEPARATOR) {
      score += index - 1;
    } else if (queryLength === 1) {
      return;
    } else {
      i = index - 2;
      while (i >= 0 && value.charAt(i) !== SEPARATOR) {
        i--;
      }
      score -= index - i + // (1)
      (valueLength - queryLength - index);
    }
    separators = 0;
    i = index - 2;
    while (i >= 0) {
      if (value.charAt(i) === SEPARATOR) {
        separators++;
      }
      i--;
    }
    score -= separators;
  }
  separators = 0;
  i = valueLength - queryLength - index - 1;
  while (i >= 0) {
    if (value.charAt(index + queryLength + i) === SEPARATOR) {
      separators++;
    }
    i--;
  }
  score -= separators * 5;
  return Math.max(1, score);
}
function fuzzyMatch() {
  if (valueLength <= queryLength || value.includes(query)) {
    return;
  }
  if (!findFuzzyMatch(0)) {
    return;
  }
  score = scoreFuzzyMatch();
  if (findFuzzyMatch(value.lastIndexOf(SEPARATOR) + 1)) {
    return Math.max(score, scoreFuzzyMatch());
  } else {
    return score;
  }
}
function findFuzzyMatch(start) {
  matchIndex = value.indexOf(query.charAt(0), start);
  if (matchIndex < 0) {
    return false;
  }
  index = matchIndex;
  for (i = 1; i < queryLength; i++) {
    index = value.indexOf(query.charAt(i), index + 1);
    if (index < 0) {
      return false;
    }
  }
  matchLength = index - matchIndex + 1;
  return true;
}
function scoreFuzzyMatch() {
  if (matchIndex === 0 || value.charAt(matchIndex - 1) === SEPARATOR) {
    return Math.max(66, 100 - matchLength);
  } else if (matchIndex + matchLength === valueLength) {
    return Math.max(33, 67 - matchLength);
  } else {
    return Math.max(1, 34 - matchLength);
  }
}
var Searcher = class _Searcher extends Events {
  static CHUNK_SIZE = 2e4;
  static DEFAULTS = {
    max_results: config.max_results,
    fuzzy_min_length: 3
  };
  static SEPARATORS_REGEXP = /#|::|:-|->|\$(?=\w)|\-(?=\w)|\:(?=\w)|\ [\/\-&]\ |:\ |\ /g;
  static EOS_SEPARATORS_REGEXP = /(\w)[\-:]$/;
  static INFO_PARANTHESES_REGEXP = /\ \(\w+?\)$/;
  static EMPTY_PARANTHESES_REGEXP = /\(\)/;
  static EVENT_REGEXP = /\ event$/;
  static DOT_REGEXP = /\.+/g;
  static WHITESPACE_REGEXP = /\s/g;
  static SYMBOL_ONLY_REGEXP = /^[^\w\s.]+$/;
  static EMPTY_STRING = "";
  static ELLIPSIS = "...";
  static STRING = "string";
  /**
   * Reduces a string to the form matches are made against: lowercased, with
   * separators collapsed to dots and decoration stripped.
   *
   * @param {string} string
   * @returns {string}
   */
  static normalizeString(string) {
    string = string.toLowerCase().replace(_Searcher.ELLIPSIS, _Searcher.EMPTY_STRING).replace(_Searcher.EVENT_REGEXP, _Searcher.EMPTY_STRING).replace(_Searcher.INFO_PARANTHESES_REGEXP, _Searcher.EMPTY_STRING);
    const normalized = string.replace(_Searcher.SEPARATORS_REGEXP, SEPARATOR).replace(_Searcher.DOT_REGEXP, SEPARATOR).replace(_Searcher.EMPTY_PARANTHESES_REGEXP, _Searcher.EMPTY_STRING).replace(_Searcher.WHITESPACE_REGEXP, _Searcher.EMPTY_STRING);
    if (normalized === SEPARATOR) {
      const symbol = string.replace(_Searcher.EMPTY_PARANTHESES_REGEXP, _Searcher.EMPTY_STRING).trim();
      if (_Searcher.SYMBOL_ONLY_REGEXP.test(symbol)) {
        return symbol;
      }
    }
    return normalized;
  }
  /**
   * Like `normalizeString`, but keeps a trailing separator meaningful.
   *
   * @param {string} string
   * @returns {string}
   */
  static normalizeQuery(string) {
    string = this.normalizeString(string);
    return string.replace(_Searcher.EOS_SEPARATORS_REGEXP, "$1.");
  }
  /** @param {SearcherOptions} [options] */
  constructor(options) {
    super();
    this.options = { ..._Searcher.DEFAULTS, ...options || {} };
  }
  /**
   * Starts a search, abandoning whatever was running.
   *
   * @param {Model[]} data The models to search. They flow back out through
   *   the `results` event unchanged.
   * @param {string} attr The attribute to match against; a string or an array of them.
   * @param {string} q
   */
  find(data, attr, q) {
    this.kill();
    this.data = data;
    this.attr = attr;
    this.query = q;
    this.setup();
    if (this.isValid()) {
      this.match();
    } else {
      this.end();
    }
  }
  /** Prepares the module-level state the match functions read. */
  setup() {
    query = this.query = _Searcher.normalizeQuery(this.query);
    queryLength = query.length;
    this.dataLength = this.data.length;
    this.matchers = [exactMatch];
    this.totalResults = 0;
    this.setupFuzzy();
  }
  /** Adds the fuzzy matcher, for queries long enough to warrant it. */
  setupFuzzy() {
    if (queryLength >= this.options.fuzzy_min_length) {
      this.matchers.push(fuzzyMatch);
    }
  }
  /** @returns {boolean} Whether the query is worth running. */
  isValid() {
    return queryLength > 0 && query !== SEPARATOR;
  }
  /** Emits a final empty result set if nothing matched, then `end`. */
  end() {
    if (!this.totalResults) {
      this.triggerResults([]);
    }
    this.trigger("end");
    this.free();
  }
  /** Abandons a search in progress. */
  kill() {
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.free();
    }
  }
  /** Drops the references the search held, so the data can be collected. */
  free() {
    this.data = null;
    this.attr = null;
    this.dataLength = null;
    this.matchers = null;
    this.matcher = null;
    this.query = null;
    this.totalResults = null;
    this.scoreMap = null;
    this.cursor = null;
    this.timeout = null;
  }
  /** Runs the next matcher over the data, or ends the search. */
  match() {
    if (!this.foundEnough() && (this.matcher = this.matchers.shift())) {
      this.setupMatcher();
      this.matchChunks();
    } else {
      this.end();
    }
  }
  /** Resets the per-matcher state: the cursor and the score buckets. */
  setupMatcher() {
    this.cursor = 0;
    this.scoreMap = new Array(101);
  }
  /** Runs one chunk, then either schedules the next or moves to the next matcher. */
  matchChunks() {
    this.matchChunk();
    if (this.cursor === this.dataLength || this.scoredEnough()) {
      this.delay(() => this.match());
      this.sendResults();
    } else {
      this.delay(() => this.matchChunks());
    }
  }
  /** Scores `chunkSize()` candidates, advancing the cursor. */
  matchChunk() {
    ({ matcher } = this);
    for (let j = 0, end = this.chunkSize(); j < end; j++) {
      const model = this.data[this.cursor];
      const attribute = (
        /** @type {string | string[]} */
        /** @type {Record<string, unknown>} */
        /** @type {unknown} */
        model[this.attr]
      );
      if (typeof attribute === "string") {
        value = attribute;
        valueLength = value.length;
        if (score = matcher()) {
          this.addResult(model, score);
        }
      } else {
        score = 0;
        for (value of attribute) {
          valueLength = value.length;
          score = Math.max(score, matcher() || 0);
        }
        if (score > 0) {
          this.addResult(model, score);
        }
      }
      this.cursor++;
    }
  }
  /** @returns {number} How many candidates are left in this chunk. */
  chunkSize() {
    if (this.cursor + _Searcher.CHUNK_SIZE > this.dataLength) {
      return this.dataLength % _Searcher.CHUNK_SIZE;
    } else {
      return _Searcher.CHUNK_SIZE;
    }
  }
  /** @returns {boolean} Whether enough perfect matches were found to stop early. */
  scoredEnough() {
    return this.scoreMap[100]?.length >= this.options.max_results;
  }
  /** @returns {boolean} Whether enough matches were found overall. */
  foundEnough() {
    return this.totalResults >= this.options.max_results;
  }
  /**
   * Files a match under its rounded score.
   *
   * @param {Model} object
   * @param {number} score
   */
  addResult(object, score2) {
    let name;
    (this.scoreMap[name = Math.round(score2)] || (this.scoreMap[name] = [])).push(object);
    this.totalResults++;
  }
  /** @returns {unknown[]} The best matches so far, highest score first. */
  getResults() {
    const results = [];
    for (let j = this.scoreMap.length - 1; j >= 0; j--) {
      var objects = this.scoreMap[j];
      if (objects) {
        results.push(...objects);
      }
    }
    return results.slice(0, this.options.max_results);
  }
  /** Emits the matches found so far, if there are any. */
  sendResults() {
    const results = this.getResults();
    if (results.length) {
      this.triggerResults(results);
    }
  }
  /** @param {unknown[]} results */
  triggerResults(results) {
    this.trigger("results", results);
  }
  /**
   * Yields to the event loop between chunks.
   *
   * @param {() => void} fn
   * @returns {ReturnType<typeof setTimeout> | void} The timeout handle, when there is one.
   */
  delay(fn) {
    return this.timeout = setTimeout(fn, 1);
  }
};
var SynchronousSearcher = class extends Searcher {
  /** Collects each matcher's results, instead of emitting them as it goes. */
  match() {
    if (this.matcher) {
      if (!this.allResults) {
        this.allResults = [];
      }
      this.allResults.push(...this.getResults());
    }
    return super.match();
  }
  /** @inheritdoc */
  free() {
    this.allResults = null;
    return super.free();
  }
  /** Emits every result collected, then ends. */
  end() {
    this.sendResults(true);
    return super.end();
  }
  /** @param {boolean} [end] Results are only emitted once, at the end. */
  sendResults(end) {
    if (end && this.allResults?.length) {
      return this.triggerResults(this.allResults);
    }
  }
  /**
   * Runs `fn` straight away, so the search never yields.
   *
   * @param {() => void} fn
   */
  delay(fn) {
    return fn();
  }
};

// assets/javascripts/models/entry.js
var Entry = class _Entry extends Model {
  /**
   * Expands a searchable string with its alias, if it has one, so that both
   * spellings match.
   *
   * @param {string} string
   * @returns {string | string[]} Both spellings when an alias applies,
   *   otherwise the string unchanged.
   */
  static applyAliases(string) {
    const aliases = config.docs_aliases;
    if (aliases.hasOwnProperty(string)) {
      return [string, aliases[string]];
    } else {
      const words = string.split(".");
      for (let i2 = 0; i2 < words.length; i2++) {
        var word = words[i2];
        if (aliases.hasOwnProperty(word)) {
          words[i2] = aliases[word];
          return [string, words.join(".")];
        }
      }
    }
    return string;
  }
  /** @param {Record<string, unknown>} [attributes] Copied onto the entry by Model. */
  constructor(attributes) {
    super(attributes);
    this.text = _Entry.applyAliases(Searcher.normalizeString(this.name));
  }
  /**
   * Makes the entry findable under another name as well.
   *
   * @param {string} name
   */
  addAlias(name) {
    const text = _Entry.applyAliases(Searcher.normalizeString(name));
    if (!Array.isArray(this.text)) {
      this.text = [this.text];
    }
    this.text.push(...Array.isArray(text) ? text : [text]);
  }
  /** @returns {string} The app path for the entry's page. */
  fullPath() {
    return this.doc.fullPath(this.isIndex() ? "" : this.path);
  }
  /** @returns {string} The path the page is stored under offline, without the hash. */
  dbPath() {
    return this.path.replace(/#.*/, "");
  }
  /** @returns {string} The app path of the entry's HTML file. */
  filePath() {
    return this.doc.fullPath(this._filePath());
  }
  /** @returns {string} Where the entry's HTML is served from. */
  fileUrl() {
    return this.doc.fileUrl(this._filePath());
  }
  /** @returns {string} The entry's path as a `.html` filename, without the hash. */
  _filePath() {
    let result = this.path.replace(/#.*/, "");
    if (result.slice(-5) !== ".html") {
      result += ".html";
    }
    return result;
  }
  /** @returns {boolean} Whether the entry stands for the doc itself. */
  isIndex() {
    return this.path === "index";
  }
  /** @returns {Type | undefined} The entry's type. */
  getType() {
    return this.doc.types.findBy("name", this.type);
  }
  /**
   * Reads the entry's page out of the offline database.
   *
   * @param {(html: string) => void} onSuccess
   * @param {() => void} onError
   * @returns {{ abort: () => void } | undefined} The pending request, when it
   *   went to the network.
   */
  loadFile(onSuccess, onError) {
    return app.db.load(this, onSuccess, onError);
  }
};

// assets/javascripts/collections/entries.js
var Entries = class extends Collection {
  /** @inheritdoc */
  model() {
    return Entry;
  }
};

// assets/javascripts/models/type.js
var Type = class extends Model {
  /** @returns {string} The app path for the type's page. */
  fullPath() {
    return `/${this.doc.slug}-${this.slug}/`;
  }
  /** @returns {Entry[]} Every entry of this type in the doc. */
  entries() {
    return this.doc.entries.findAllBy("type", this.name);
  }
  /** @returns {Entry} An entry standing for the type's page, so that it can be searched for. */
  toEntry() {
    return new Entry({
      doc: this.doc,
      name: `${this.doc.name} / ${this.name}`,
      path: ".." + this.fullPath()
    });
  }
};

// assets/javascripts/collections/types.js
var Types = class _Types extends Collection {
  /** @inheritdoc */
  model() {
    return Type;
  }
  static GUIDES_RGX = /(^|\()(guides?|tutorials?|reference|book|getting\ started|manual|examples)($|[\):])/i;
  static APPENDIX_RGX = /appendix/i;
  /**
   * Splits the types into guides, regular types and appendices, in that
   * order, dropping any group that ends up empty.
   *
   * @returns {unknown[][]}
   */
  groups() {
    const result = [];
    for (var type of this.models) {
      const name = this._groupFor(type);
      result[name] ||= [];
      result[name].push(type);
    }
    return result.filter((e) => e.length > 0);
  }
  /**
   * @param {Type} type
   * @returns {number} The index of the group the type belongs in.
   */
  _groupFor(type) {
    if (_Types.GUIDES_RGX.test(type.name)) {
      return 0;
    } else if (_Types.APPENDIX_RGX.test(type.name)) {
      return 2;
    } else {
      return 1;
    }
  }
};

// assets/javascripts/models/doc.js
var Doc = class _Doc extends Model {
  static NUMBERED_VERSION_RGX = /^\d+(\.\d+)*$/;
  /**
   * @param {Record<string, unknown>} [attributes] Copied onto the doc by Model;
   *   the derived attributes are then worked out from them.
   */
  constructor(attributes) {
    super(attributes);
    this.reset(this);
    this.slug_without_version = this.slug.split("~")[0];
    this.fullName = `${this.name}` + (this.version ? ` ${this.version}` : "");
    this.icon = this.slug_without_version;
    if (this.version) {
      this.short_version = this.version.split(" ")[0];
    }
    this.text = this.toEntry().text;
  }
  /**
   * Reloads the entries and types from freshly fetched index data.
   *
   * @param {{ entries?: unknown, types?: unknown, learn?: LearnPageData[] }} data Freshly fetched index
   *   data, or the doc itself when its attributes carry the index.
   */
  reset(data) {
    this.resetEntries(data.entries);
    this.resetTypes(data.types);
    if (data !== this && data.learn) {
      this.learn = data.learn;
    }
  }
  /** @param {unknown} [entries] */
  resetEntries(entries) {
    this.entries = new Entries(
      /** @type {unknown[]} */
      entries
    );
    this.entries.each((entry) => {
      return entry.doc = this;
    });
  }
  /** @param {unknown} [types] */
  resetTypes(types) {
    this.types = new Types(
      /** @type {unknown[]} */
      types
    );
    this.types.each((type) => {
      return type.doc = this;
    });
  }
  /**
   * @param {string} [path] Relative to the doc.
   * @returns {string} The app path for the page.
   */
  fullPath(path2) {
    if (path2 == null) {
      path2 = "";
    }
    if (path2[0] !== "/") {
      path2 = `/${path2}`;
    }
    return `/${this.slug}${path2}`;
  }
  /**
   * @returns {string} Where the doc's files are served from. The docs built
   *   into the app come from the app itself, even when the others are on a CDN.
   */
  origin() {
    return this.local ? "/docs" : config.docs_origin;
  }
  /**
   * @param {string} [path]
   * @returns {string} Where the page's HTML is served from.
   */
  fileUrl(path2) {
    return `${this.origin()}${this.fullPath(path2)}?${this.mtime}`;
  }
  /** @returns {string} Where the doc's offline database is served from. */
  dbUrl() {
    return `${this.origin()}/${this.slug}/${config.db_filename}?${this.mtime}`;
  }
  /** @returns {string} Where the doc's entry index is served from. */
  indexUrl() {
    return `${this.origin()}/${this.slug}/${config.index_filename}?${this.mtime}`;
  }
  /**
   * The entry standing for the doc itself, so that it can be searched for
   * by name. Built once and reused.
   *
   * @returns {Entry}
   */
  toEntry() {
    if (this.entry) {
      return this.entry;
    }
    this.entry = new Entry({
      doc: this,
      name: this.fullName,
      path: "index"
    });
    if (this.version) {
      this.entry.addAlias(this.name);
    }
    return this.entry;
  }
  /**
   * @param {string} path
   * @param {string} [hash] Preferred over `path` alone when it matches an entry.
   * @returns {Entry | undefined}
   */
  findEntryByPathAndHash(path2, hash) {
    const entry = hash && this.entries.findBy("path", `${path2}#${hash}`);
    if (entry) {
      return entry;
    } else if (path2 === "index") {
      return this.toEntry();
    } else {
      return this.entries.findBy("path", path2);
    }
  }
  /**
   * Fetches the doc's entry index, or reads it from the cache.
   *
   * @param {() => void} onSuccess
   * @param {() => void} onError
   * @param {DocLoadOptions} [options]
   */
  load(onSuccess, onError, options = {}) {
    const fromNetwork = () => {
      ajax({
        url: this.indexUrl(),
        success: (data) => {
          this.reset(data);
          onSuccess();
          if (options.writeCache) {
            app.db.storeIndex(this, this.mtime, data);
          }
        },
        error: onError
      });
    };
    if (!options.readCache) {
      fromNetwork();
      return;
    }
    app.db.loadIndex(this, this.mtime, (data) => {
      if (data) {
        this.reset(data);
        onSuccess();
      } else {
        fromNetwork();
      }
    });
  }
  /**
   * Downloads the doc's database and stores it offline. Does nothing while an
   * install or uninstall is already running.
   *
   * @param {() => void} onSuccess
   * @param {() => void} onError
   * @param {(event: ProgressEvent) => void} [onProgress]
   */
  install(onSuccess, onError, onProgress) {
    if (this.installing) {
      return;
    }
    this.installing = true;
    const error2 = () => {
      this.installing = null;
      onError();
    };
    const success = (data) => {
      this.installing = null;
      app.db.store(this, data, this.mtime, onSuccess, error2);
    };
    ajax({
      url: this.dbUrl(),
      success,
      error: error2,
      progress: onProgress,
      timeout: 3600
    });
  }
  /**
   * Removes the doc's offline database.
   *
   * @param {() => void} onSuccess
   * @param {() => void} onError
   */
  uninstall(onSuccess, onError) {
    if (this.installing) {
      return;
    }
    this.installing = true;
    const success = () => {
      this.installing = null;
      onSuccess();
    };
    const error2 = () => {
      this.installing = null;
      onError();
    };
    app.db.unstore(this, success, error2);
  }
  /** @param {(status: InstallStatus) => void} callback */
  getInstallStatus(callback) {
    app.db.version(
      this,
      (value2) => callback({ installed: !!value2, mtime: value2 })
    );
  }
  /**
   * Whether the doc holds a numbered version of its documentation (e.g. "3.9"),
   * as opposed to a variant (e.g. "10 LTS" or "Python"), which can't be
   * ordered. An empty version means the doc holds the latest version
   * (e.g. `angular`), whereas docs without a version aren't versioned at all.
   *
   * @returns {boolean}
   */
  hasNumberedVersion() {
    return this.version === "" || _Doc.NUMBERED_VERSION_RGX.test(this.version || "");
  }
  /**
   * Compares numbered versions (e.g. "3.9" is older than "3.12").
   * An empty version means the latest version and is newer than any other.
   *
   * @param {Doc} other
   * @returns {boolean}
   */
  isNewerVersionThan(other) {
    if (this.version === "" || other.version === "") {
      return this.version === "" && other.version !== "";
    }
    const version = this.version.split(".");
    const otherVersion = other.version.split(".");
    for (let i2 = 0; i2 < Math.max(version.length, otherVersion.length); i2++) {
      const diff = (parseInt(version[i2], 10) || 0) - (parseInt(otherVersion[i2], 10) || 0);
      if (diff !== 0) {
        return diff > 0;
      }
    }
    return false;
  }
  /**
   * @param {Doc[]} docs
   * @returns {unknown} The doc holding the latest version of the same
   *   documentation among `docs`, or the doc itself when there is none.
   */
  findLatestVersion(docs) {
    let latest = this;
    if (!this.hasNumberedVersion()) {
      return latest;
    }
    for (var doc of docs) {
      if (doc.name === this.name && doc.hasNumberedVersion() && doc.isNewerVersionThan(latest)) {
        latest = doc;
      }
    }
    return latest;
  }
  /**
   * @param {InstallStatus | undefined} status
   * @returns {boolean} Whether the offline copy is older than the served one.
   */
  isOutdated(status) {
    if (!status) {
      return false;
    }
    const isInstalled = status.installed || app.settings.get("autoInstall");
    return isInstalled && this.mtime !== status.mtime;
  }
};

// assets/javascripts/collections/docs.js
var Docs = class _Docs extends Collection {
  /** @inheritdoc */
  model() {
    return Doc;
  }
  static NORMALIZE_VERSION_RGX = /\.(\d)$/;
  static NORMALIZE_VERSION_SUB = ".0$1";
  // Load models concurrently.
  // It's not pretty but I didn't want to import a promise library only for this.
  static CONCURRENCY = 3;
  /**
   * @param {string} slug With or without a version.
   * @returns {Doc | undefined}
   */
  findBySlug(slug) {
    return this.findBy("slug", slug) || this.findBy("slug_without_version", slug);
  }
  /**
   * Orders by name, then by version with the newest first. Sorts in place.
   *
   * @returns {unknown[]}
   */
  sort() {
    return this.models.sort((a, b) => {
      if (a.name === b.name) {
        if (!a.version || a.version.replace(
          _Docs.NORMALIZE_VERSION_RGX,
          _Docs.NORMALIZE_VERSION_SUB
        ) > b.version.replace(
          _Docs.NORMALIZE_VERSION_RGX,
          _Docs.NORMALIZE_VERSION_SUB
        )) {
          return -1;
        } else {
          return 1;
        }
      } else if (a.name.toLowerCase() > b.name.toLowerCase()) {
        return 1;
      } else {
        return -1;
      }
    });
  }
  /**
   * Loads every doc's index, `CONCURRENCY` at a time. `onError` is called at
   * most once, with the first failure.
   *
   * @param {() => void} onComplete
   * @param {((args: unknown[]) => void) | null} onError
   * @param {DocLoadOptions} [options]
   */
  load(onComplete, onError, options) {
    let i2 = 0;
    var next = () => {
      if (i2 < this.models.length) {
        this.models[i2].load(next, fail, options);
      } else if (i2 === this.models.length + _Docs.CONCURRENCY - 1) {
        onComplete();
      }
      i2++;
    };
    var fail = function(...args) {
      if (onError) {
        onError(args);
        onError = null;
      }
      next();
    };
    for (let j = 0, end = _Docs.CONCURRENCY; j < end; j++) {
      next();
    }
  }
  /**
   * Removes every doc's offline database, one at a time.
   *
   * @param {() => void} callback
   */
  uninstall(callback) {
    let i2 = 0;
    var next = () => {
      if (i2 < this.models.length) {
        this.models[i2++].uninstall(next, next);
      } else {
        callback();
      }
    };
    next();
  }
  /** @param {(statuses: Record<string, InstallStatus> | false) => void} callback */
  getInstallStatuses(callback) {
    app.db.versions(this.models, (versions) => {
      if (!versions) {
        callback(false);
        return;
      }
      const statuses = {};
      for (var key in versions) {
        var value2 = versions[key];
        statuses[key] = { installed: !!value2, mtime: value2 };
      }
      callback(statuses);
    });
  }
  /** @param {(count: number) => void} callback Given the number of outdated docs. */
  checkForUpdates(callback) {
    this.getInstallStatuses((statuses) => {
      let i2 = 0;
      if (statuses) {
        for (var slug in statuses) {
          var status = statuses[slug];
          if (this.findBy("slug", slug).isOutdated(status)) {
            i2 += 1;
          }
        }
      }
      callback(i2);
    });
  }
  /** Reinstalls every doc whose offline copy is out of date. */
  updateInBackground() {
    this.getInstallStatuses((statuses) => {
      if (!statuses) {
        return;
      }
      for (var slug in statuses) {
        var status = statuses[slug];
        var doc = this.findBy("slug", slug);
        if (doc.isOutdated(status)) {
          doc.install($.noop, $.noop);
        }
      }
    });
  }
};

// assets/javascripts/lib/notebook.js
var KEY = "notebook";
var VERSION = 1;
var MAX_HISTORY = 50;
var SHELL = ["bash", "sh", "shell", "console"];
var Notebook = class _Notebook {
  /** @param {{ get(key: string): unknown, set(key: string, value: unknown): unknown }} [storage] */
  constructor(storage) {
    this.storage = storage || new LocalStorageStore();
  }
  /** @returns {NotebookData} Read back each time, so a second tab's writes aren't lost. */
  read() {
    return _Notebook.clean(this.storage.get(KEY));
  }
  /**
   * @param {(data: NotebookData) => void} change
   * @returns {boolean} Whether the change was stored. It isn't when the
   *   browser blocks storage or has run out of room.
   */
  update(change) {
    const data = this.read();
    change(data);
    return !!this.storage.set(KEY, data);
  }
  /**
   * Makes a notebook out of anything, dropping what doesn't fit. Imported
   * files go through this too, and their text ends up on the page.
   *
   * @param {any} value
   * @returns {NotebookData}
   */
  static clean(value2) {
    const object = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
    const list = (v) => Array.isArray(v) ? v : [];
    const page2 = (v) => v && typeof v.path === "string" && /^\/(?!\/)/.test(v.path) && typeof v.title === "string" ? { path: v.path, title: v.title, doc: String(v.doc || ""), at: Number(v.at) || 0 } : null;
    const pages = (v, extra) => {
      const result = {};
      for (const item of Object.values(object(v))) {
        const ref = page2(item);
        const more = ref && extra(item);
        if (more) result[ref.path] = { ...ref, ...more };
      }
      return result;
    };
    value2 = object(value2);
    return {
      version: VERSION,
      bookmarks: pages(value2.bookmarks, () => ({})),
      notes: pages(value2.notes, (v) => typeof v.text === "string" && v.text.trim() ? { text: v.text } : null),
      progress: pages(
        value2.progress,
        (v) => ["understood", "revise"].includes(v.status) ? { status: v.status } : null
      ),
      snippets: list(value2.snippets).flatMap((v) => {
        const ref = page2(v);
        return ref && typeof v.code === "string" ? [{ ...ref, id: String(v.id), code: v.code, language: String(v.language || ""), kind: v.kind === "command" ? "command" : "snippet" }] : [];
      }),
      recent: list(value2.recent).map(page2).filter(Boolean),
      searches: list(value2.searches).filter((v) => typeof v?.query === "string").map((v) => ({ query: v.query, at: Number(v.at) || 0 }))
    };
  }
  /**
   * @param {PageRef} page
   * @returns {boolean} Whether the page is bookmarked now.
   */
  toggleBookmark(page2) {
    this.update((data) => {
      if (data.bookmarks[page2.path]) delete data.bookmarks[page2.path];
      else data.bookmarks[page2.path] = { ...page2, at: Date.now() };
    });
    return !!this.read().bookmarks[page2.path];
  }
  /**
   * Stores a note, or removes it when the text is empty.
   *
   * @param {PageRef} page
   * @param {string} text
   * @returns {boolean} Whether it was stored.
   */
  setNote(page2, text) {
    return this.update((data) => {
      if (text.trim()) data.notes[page2.path] = { ...page2, text, at: Date.now() };
      else delete data.notes[page2.path];
    });
  }
  /**
   * Marks a page, or clears the mark when it already has it.
   *
   * @param {PageRef} page
   * @param {"understood" | "revise"} status
   */
  toggleProgress(page2, status) {
    this.update((data) => {
      if (data.progress[page2.path]?.status === status) delete data.progress[page2.path];
      else data.progress[page2.path] = { ...page2, status, at: Date.now() };
    });
  }
  /**
   * @param {PageRef} page
   * @param {string} code
   * @param {string} language
   * @returns {boolean} Whether it is saved now. Saving it again removes it.
   */
  toggleSnippet(page2, code, language) {
    const same = (s) => s.code === code && s.path === page2.path;
    this.update((data) => {
      if (data.snippets.some(same)) {
        data.snippets = data.snippets.filter((s) => !same(s));
      } else {
        const at = Date.now();
        const kind = SHELL.includes(language) ? "command" : "snippet";
        data.snippets.unshift({ ...page2, id: `${at}-${data.snippets.length}`, code, language, kind, at });
      }
    });
    return this.read().snippets.some(same);
  }
  /** @param {PageRef} page */
  visit(page2) {
    this.update((data) => {
      data.recent = [{ ...page2, at: Date.now() }, ...data.recent.filter((p) => p.path !== page2.path)].slice(0, MAX_HISTORY);
    });
  }
  /** @param {string} query */
  search(query2) {
    query2 = query2.trim();
    if (query2.length < 2) return;
    this.update((data) => {
      data.searches = [{ query: query2, at: Date.now() }, ...data.searches.filter((s) => s.query !== query2)].slice(0, MAX_HISTORY);
    });
  }
  /**
   * @param {"bookmarks" | "notes" | "progress" | "snippets" | "recent" | "searches"} section
   * @param {string} [id] The item to remove: a path, or a snippet's id.
   *   Without it the whole section goes.
   */
  remove(section2, id) {
    this.update((data) => {
      if (section2 === "snippets" || section2 === "recent" || section2 === "searches") {
        const keep = (item) => id != null && (section2 === "snippets" ? item.id : item.path || item.query) !== id;
        data[section2] = /** @type {any} */
        /** @type {any[]} */
        data[section2].filter(keep);
      } else if (id == null) {
        data[section2] = {};
      } else {
        delete data[section2][id];
      }
    });
  }
  /** Empties the notebook. */
  clear() {
    this.storage.set(KEY, _Notebook.clean(null));
  }
  /**
   * Adds the contents of an exported file. Where both have a note for a page,
   * the newer one wins, so importing an old backup never loses writing.
   *
   * @param {unknown} value
   * @returns {boolean} Whether the value was a notebook, and was stored.
   */
  import(value2) {
    if (!value2 || typeof value2 !== "object" || !("version" in value2) || !("notes" in value2)) return false;
    const incoming = _Notebook.clean(value2);
    return this.update((data) => {
      for (
        const section2 of
        /** @type {const} */
        ["bookmarks", "notes", "progress"]
      ) {
        for (const [path2, item] of Object.entries(incoming[section2])) {
          if (!data[section2][path2] || data[section2][path2].at < item.at) {
            data[section2][path2] = item;
          }
        }
      }
      const known = new Set(data.snippets.map((s) => s.path + s.code));
      data.snippets.push(...incoming.snippets.filter((s) => !known.has(s.path + s.code)));
      const merge = (a, b, key) => [...new Map([...a, ...b].sort((x, y) => x.at - y.at).map((item) => [item[key], item])).values()].sort((x, y) => y.at - x.at).slice(0, MAX_HISTORY);
      data.recent = merge(data.recent, incoming.recent, "path");
      data.searches = merge(data.searches, incoming.searches, "query");
    });
  }
  /** @returns {string} The notes as a Markdown document. */
  notesAsMarkdown() {
    const notes = Object.values(this.read().notes).sort((a, b) => a.title.localeCompare(b.title));
    return `# My notes

${notes.map((n) => `## ${n.title}

${n.doc}: ${n.path}

${n.text.trim()}
`).join("\n")}`;
  }
};
var notebook = new Notebook();

// assets/javascripts/lib/favicon.js
var defaultUrl = null;
var currentSlug = null;
var imageCache = {};
var urlCache = {};
var withImage = function(url, action) {
  if (imageCache[url]) {
    return action(imageCache[url]);
  } else {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    return img.onload = () => {
      imageCache[url] = img;
      return action(img);
    };
  }
};
var setFaviconForDoc = function(doc) {
  if (currentSlug === doc.slug || app.settings.get("noDocSpecificIcon")) {
    return;
  }
  const favicon = (
    /** @type {HTMLLinkElement} */
    $('link[rel="icon"]')
  );
  if (defaultUrl === null) {
    defaultUrl = favicon.href;
  }
  if (urlCache[doc.slug]) {
    favicon.href = urlCache[doc.slug];
    currentSlug = doc.slug;
    return;
  }
  const iconEl = $(`._icon-${doc.slug.split("~")[0]}`);
  if (iconEl === null) {
    return;
  }
  const styles = window.getComputedStyle(iconEl, ":before");
  const backgroundPositionX = styles["background-position-x"];
  const backgroundPositionY = styles["background-position-y"];
  if (backgroundPositionX === void 0 || backgroundPositionY === void 0) {
    return;
  }
  const bgUrl = config.favicon_spritesheet;
  const sourceSize = 16;
  const sourceX = Math.abs(parseInt(backgroundPositionX.slice(0, -2)));
  const sourceY = Math.abs(parseInt(backgroundPositionY.slice(0, -2)));
  return withImage(
    bgUrl,
    (docImg) => withImage(defaultUrl, function(defaultImg) {
      const size = defaultImg.width;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = size;
      canvas.height = size;
      ctx.drawImage(defaultImg, 0, 0);
      const docIconPercentage = 65;
      const destinationCoords = size / 100 * (100 - docIconPercentage);
      const destinationSize = size / 100 * docIconPercentage;
      ctx.drawImage(
        docImg,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        destinationCoords,
        destinationCoords,
        destinationSize,
        destinationSize
      );
      try {
        urlCache[doc.slug] = canvas.toDataURL();
        favicon.href = urlCache[doc.slug];
        return currentSlug = doc.slug;
      } catch (error2) {
        Raven.captureException(error2, { level: "info" });
        return resetFavicon();
      }
    })
  );
};
var resetFavicon = function() {
  if (defaultUrl !== null && currentSlug !== null) {
    $('link[rel="icon"]').href = defaultUrl;
    return currentSlug = null;
  }
};

// assets/javascripts/lib/toc.js
var MIN_HEADINGS = 3;
var MAX_ENTRIES = 40;
function selectTocHeadings(headings) {
  if (headings.length === 0) {
    return [];
  }
  const top = Math.min(...headings.map((heading) => heading.level));
  const below = headings.map((heading) => heading.level).filter((level) => level > top);
  const next = below.length > 0 ? Math.min(...below) : top;
  let picked = headings.filter(
    (heading) => heading.level === top || heading.level === next
  );
  if (picked.length > MAX_ENTRIES) {
    picked = headings.filter((heading) => heading.level === top);
    if (picked.length < MIN_HEADINGS) {
      picked = headings.filter((heading) => heading.level === next);
    }
  }
  return picked.length >= MIN_HEADINGS ? picked : [];
}
function tocId(text, taken) {
  const slug = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") || "section";
  let id = `_toc-${slug}`;
  for (let n = 2; taken.has(id); n++) {
    id = `_toc-${slug}-${n}`;
  }
  taken.add(id);
  return id;
}
function tocHtml(headings, collapsed = false) {
  if (headings.length === 0) {
    return "";
  }
  const top = Math.min(...headings.map((heading) => heading.level));
  const items = headings.map(
    (heading) => `<li class="_toc-item${heading.level > top ? " _toc-sub" : ""}"><a href="#${$.escape(encodeURIComponent(heading.id))}" class="_toc-link">${$.escape(heading.text)}</a></li>`
  );
  return `<details class="_toc _page-toc"${collapsed ? "" : " open"}><summary class="_toc-title">Table of Contents</summary><nav aria-label="Table of Contents"><ul class="_toc-list">${items.join("")}</ul></nav></details>`;
}

// assets/javascripts/views/misc/notice.js
var Notice = class extends View {
  static className = "_notice";
  static attributes = { role: "alert" };
  /**
   * @param {string} type Names the template to render.
   * @param {...unknown} args Passed on to the template.
   */
  constructor(type, ...args) {
    super();
    this.type = type;
    this.args = args || [];
    this.init0();
    this.refreshElements();
  }
  /** Called by the constructor once `args` is set. */
  init0() {
    this.activate();
  }
  /** Also puts the notice on the page. */
  activate() {
    if (super.activate()) {
      this.show();
    }
  }
  /** Also takes it off. */
  deactivate() {
    if (super.deactivate()) {
      this.hide();
    }
  }
  /** Renders the notice and puts it above the content. */
  show() {
    this.html(this.tmpl(`${this.type}Notice`, ...this.args));
    this.prependTo(app.el);
  }
  /** Takes it off the page. */
  hide() {
    $.remove(this.el);
  }
};

// assets/javascripts/views/pages/base.js
var BasePage = class extends View {
  /**
   * @param {HTMLElement} el
   * @param {Entry} entry
   */
  constructor(el, entry) {
    super(el);
    this.entry = entry;
  }
  /** Also drops the code blocks left to highlight. */
  deactivate() {
    if (super.deactivate()) {
      this.highlightNodes = [];
    }
  }
  /**
   * @param {string} content
   * @param {boolean} [fromCache]
   */
  render(content, fromCache) {
    if (fromCache == null) {
      fromCache = false;
    }
    this.highlightNodes = [];
    this.previousTiming = null;
    if (!this.statics().className) {
      this.addClass(`_${this.entry.doc.type}`);
    }
    this.html(content);
    if (!fromCache) {
      this.highlightCode();
    }
    this.activate();
    if (this.afterRender) {
      this.delay(this.afterRender);
    }
    if (this.highlightNodes.length > 0) {
      requestAnimationFrame(() => this.paintCode());
    }
  }
  /** Collects the code blocks and starts painting them. */
  highlightCode() {
    for (var el of this.findAll("pre[data-language]")) {
      var language = el.getAttribute("data-language");
      el.classList.add(`language-${language}`);
      this.highlightNodes.push(el);
    }
  }
  /**
   * Highlights as many code blocks as fit in the frame, then yields.
   *
   * @param {number} [timing] When the current frame started.
   */
  paintCode(timing) {
    if (this.previousTiming) {
      if (Math.round(1e3 / (timing - this.previousTiming)) > 50) {
        this.nodesPerFrame = Math.round(
          Math.min(this.nodesPerFrame * 1.25, 50)
        );
      } else {
        this.nodesPerFrame = Math.round(Math.max(this.nodesPerFrame * 0.8, 10));
      }
    } else {
      this.nodesPerFrame = 10;
    }
    for (var el of this.highlightNodes.splice(0, this.nodesPerFrame)) {
      const buttons = el.querySelectorAll(":scope > button");
      for (const button of buttons) {
        $.remove(button);
      }
      Prism.highlightElement(el);
      for (const button of buttons) {
        $.append(el, button);
      }
    }
    if (this.highlightNodes.length > 0) {
      requestAnimationFrame(() => this.paintCode());
    }
    this.previousTiming = timing;
  }
};

// assets/javascripts/views/pages/hidden.js
var HiddenPage = class extends View {
  static events = { click: "onClick" };
  /**
   * @param {HTMLElement} el
   * @param {Entry} entry
   */
  constructor(el, entry) {
    super(el);
    this.entry = entry;
  }
  /** @inheritdoc */
  init() {
    this.notice = new Notice("disabledDoc");
    this.addSubview(this.notice);
    this.activate();
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const link = $.closestLink(event.target, this.el);
    if (link) {
      $.stopEvent(event);
      $.popup(link);
    }
  }
};

// assets/javascripts/views/pages/learn.js
var LearnPage = class extends BasePage {
  static events = { change: "onChange" };
  /** Shows the pages matching both menus, and hides the topics left empty. */
  onChange() {
    const form = (
      /** @type {HTMLFormElement | undefined} */
      this.find("._learn-filters")
    );
    if (!form) {
      return;
    }
    const wanted = new FormData(form);
    let count = 0;
    for (const group of this.findAll("._learn-group")) {
      let shown = 0;
      for (
        const item of
        /** @type {NodeListOf<HTMLElement>} */
        group.querySelectorAll("li")
      ) {
        item.hidden = ["technology", "difficulty"].some(
          (name) => wanted.get(name) && item.dataset[name] !== wanted.get(name)
        );
        shown += item.hidden ? 0 : 1;
      }
      group.hidden = shown === 0;
      count += shown;
    }
    this.find("._learn-count").textContent = `${count} ${count === 1 ? "page" : "pages"}`;
  }
};

// assets/javascripts/views/pages/jquery.js
var JqueryPage = class _JqueryPage extends BasePage {
  static demoClassName = "_jquery-demo";
  /** @inheritdoc */
  afterRender() {
    for (var iframe of this.findAllByTag("iframe")) {
      iframe.style.display = "none";
      this.onIframeLoaded = this.onIframeLoaded.bind(this);
      $.on(iframe, "load", this.onIframeLoaded);
    }
    return this.runExamples();
  }
  /** @param {ViewEvent} event */
  onIframeLoaded(event) {
    event.target.style.display = "";
    $.off(event.target, "load", this.onIframeLoaded);
  }
  /** Renders every example on the page. */
  runExamples() {
    for (var el of this.findAllByClass("entry-example")) {
      try {
        this.runExample(el);
      } catch (error2) {
      }
    }
  }
  /** @param {HTMLElement} el The example's container. */
  runExample(el) {
    const source = el.getElementsByClassName("syntaxhighlighter")[0];
    if (!source || source.innerHTML.indexOf("!doctype") === -1) {
      return;
    }
    let iframe = (
      /** @type {HTMLIFrameElement} */
      el.getElementsByClassName(_JqueryPage.demoClassName)[0]
    );
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.className = _JqueryPage.demoClassName;
      iframe.width = "100%";
      iframe.height = "200";
      el.appendChild(iframe);
    }
    const doc = iframe.contentDocument;
    doc.write(this.fixIframeSource(source.textContent));
    doc.close();
  }
  /**
   * @param {string} source
   * @returns {string} The example's HTML, fixed up to run inside the app.
   */
  fixIframeSource(source) {
    source = source.replace(
      '"/resources/',
      '"https://api.jquery.com/resources/'
    );
    source = source.replace(
      "</head>",
      `<style>
  html, body { border: 0; margin: 0; padding: 0; }
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
</style>
<script>
  $.ajaxPrefilter(function(opt, opt2, xhr) {
    if (opt.url.indexOf('http') !== 0) {
      xhr.abort();
      document.body.innerHTML = "<p><strong>This demo cannot run inside CharanDocs.</strong></p>";
    }
  });
<\/script>
</head>`
    );
    return source.replace(/<script>/gi, '<script nonce="devdocs">');
  }
};

// assets/javascripts/views/pages/rdoc.js
var RdocPage = class extends BasePage {
  static events = { click: "onClick" };
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (!event.target.classList.contains("method-click-advice")) {
      return;
    }
    $.stopEvent(event);
    const source = $(
      ".method-source-code",
      event.target.closest(".method-detail")
    );
    const isShown = source.style.display === "block";
    source.style.display = isShown ? "none" : "block";
    return event.target.textContent = isShown ? "Show source" : "Hide source";
  }
};

// assets/javascripts/views/pages/sqlite.js
var SqlitePage = class extends BasePage {
  static events = { click: "onClick" };
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const id = event.target.getAttribute("data-toggle");
    if (!id) {
      return;
    }
    const el = this.find(`#${id}`);
    if (!el) {
      return;
    }
    $.stopEvent(event);
    if (el.style.display === "none") {
      el.style.display = "block";
      event.target.textContent = "hide";
    } else {
      el.style.display = "none";
      event.target.textContent = "show";
    }
  }
};

// assets/javascripts/views/pages/support_tables.js
var SupportTablesPage = class extends BasePage {
  static events = { click: "onClick" };
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (!event.target.classList.contains("show-all")) {
      return;
    }
    $.stopEvent(event);
    let el = event.target;
    while (el.tagName !== "TABLE") {
      el = el.parentElement;
    }
    el.classList.add("show-all");
  }
};

// assets/javascripts/views/content/study_bar.js
var StudyBar = class _StudyBar extends View {
  static className = "_study";
  static events = {
    click: "onClick",
    keydown: "onKeydown",
    keypress: "onKeypress"
  };
  static shortcuts = {
    altL: "switchMode",
    altB: "toggleBookmark",
    altN: "toggleNote"
  };
  /** @param {Entry} entry */
  constructor(entry) {
    super();
    this.entry = entry;
    this.page = _StudyBar.pageRef(entry);
    this.learnPage = learn.pageFor(entry);
    this.isLearn = learn.isLearn(entry);
    this.render();
    this.activate();
  }
  /**
   * @param {Entry} entry
   * @returns {{ path: string, title: string, doc: string }} What the notebook
   *   files the page under. Entries can be sections of a page, so the hash is
   *   dropped: a note belongs to the page.
   */
  static pageRef(entry) {
    const path2 = entry.doc.fullPath(entry.dbPath());
    const whole = entry.doc.entries.findBy("path", entry.dbPath()) || entry;
    return { path: path2, title: whole.name, doc: entry.doc.fullName };
  }
  /** Draws the bar in the page's current state. */
  render() {
    const data = notebook.read();
    this.html(
      this.tmpl("studyBar", {
        isLearn: this.isLearn,
        hasLearn: !!this.learnPage,
        hasIndex: !!learn.index,
        preferred: learn.isPreferred(),
        reference: this.reference(),
        bookmarked: !!data.bookmarks[this.page.path],
        status: data.progress[this.page.path]?.status,
        note: data.notes[this.page.path]?.text
      })
    );
  }
  /** @returns {{ href: string, external: boolean } | undefined} The official page behind a Learn page. */
  reference() {
    if (!this.isLearn) {
      return { href: this.page.path, external: false };
    }
    const path2 = this.learnPage && learn.referencePath(this.learnPage);
    if (path2) {
      return { href: path2, external: false };
    }
    const link = (
      /** @type {HTMLAnchorElement | null} */
      document.querySelector("._page #official + ul a[href]")
    );
    return link ? { href: link.href, external: true } : void 0;
  }
  /** Goes to the other mode's version of the page. */
  switchMode() {
    this.show(this.isLearn ? "reference" : "learn");
  }
  /** @param {string} mode */
  show(mode) {
    if (mode === "learn") {
      app.settings.set("readingMode", "learn");
      if (!this.isLearn && this.learnPage) {
        app.router.show(learn.doc.fullPath(this.learnPage.path));
      } else {
        this.render();
      }
      return;
    }
    const reference = this.reference();
    if (reference?.external) {
      $.popup(reference.href);
      return;
    }
    app.settings.set("readingMode", "reference");
    if (this.isLearn && reference) {
      app.router.show(reference.href);
    } else {
      this.render();
    }
  }
  /** Files the page under the bookmarks, or takes it out. */
  toggleBookmark() {
    notebook.toggleBookmark(this.page);
    this.render();
  }
  /** Opens the note, or saves and closes it. */
  toggleNote() {
    const panel = this.find("._study-note");
    if (panel.hidden) {
      panel.hidden = false;
      this.find("textarea").focus();
    } else {
      this.saveNote();
    }
  }
  /** Stores the note and closes the panel, unless it couldn't be stored. */
  saveNote() {
    const { value: value2 } = (
      /** @type {HTMLTextAreaElement} */
      this.find("textarea")
    );
    if (notebook.setNote(this.page, value2)) {
      this.render();
    } else {
      this.find("._study-problem").hidden = false;
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const button = $.eventTarget(event).closest("[data-study]");
    if (!button) {
      return;
    }
    $.stopEvent(event);
    const action = button.getAttribute("data-study");
    switch (action) {
      case "learn":
      case "reference":
        this.show(action);
        break;
      case "bookmark":
        this.toggleBookmark();
        break;
      case "note":
        this.toggleNote();
        break;
      case "save-note":
        this.saveNote();
        break;
      case "understood":
      case "revise":
        notebook.toggleProgress(this.page, action);
        this.render();
        break;
    }
  }
  /**
   * Keeps the app's shortcuts out of the note, where the letters and arrows
   * are for writing. Escape closes it, as it does everything else.
   *
   * @param {ViewKeyboardEvent} event
   */
  onKeydown(event) {
    if (event.target.tagName !== "TEXTAREA") {
      return;
    }
    event.stopPropagation();
    if (event.key === "Escape" || event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      this.saveNote();
    }
  }
  /** @param {ViewKeyboardEvent} event */
  onKeypress(event) {
    if (event.target.tagName === "TEXTAREA") {
      event.stopPropagation();
    }
  }
};

// assets/javascripts/views/content/entry_page.js
var TYPE_PAGES = { JqueryPage, LearnPage, RdocPage, SqlitePage, SupportTablesPage };
var EntryPage = class _EntryPage extends View {
  static className = "_page";
  static errorClass = "_page-error";
  static events = { click: "onClick" };
  static shortcuts = {
    altC: "onAltC",
    altO: "onAltO"
  };
  static routes = { before: "beforeRoute" };
  static LINKS = {
    home: "Homepage",
    code: "Source code"
  };
  /** @inheritdoc */
  init() {
    this.cacheMap = {};
    this.cacheStack = [];
    this.el.addEventListener(
      "toggle",
      (event) => this.onTocToggle(event),
      true
    );
  }
  /**
   * Remembers whether the table of contents was folded, for the next page.
   *
   * @param {Event} event
   */
  onTocToggle(event) {
    const toc = (
      /** @type {HTMLElement} */
      event.target
    );
    if (toc.matches?.("._page-toc")) {
      app.settings.set(
        "tocCollapsed",
        !/** @type {HTMLDetailsElement} */
        toc.open
      );
    }
  }
  /** Also abandons any page still loading. */
  deactivate() {
    if (super.deactivate()) {
      this.hideTransientNotice();
      this.empty();
      this.entry = null;
    }
  }
  /** Announces that a page is on its way. */
  loading() {
    this.empty();
    this.trigger("loading");
  }
  /**
   * @param {string} content The entry's HTML.
   * @param {boolean} [fromCache] Whether it came from the in-memory cache,
   *   in which case it has already been prepared.
   */
  render(content, fromCache) {
    if (content == null) {
      content = "";
    }
    if (fromCache == null) {
      fromCache = false;
    }
    if (!this.activated) {
      return;
    }
    this.empty();
    this.subview = new (this.subViewClass())(this.el, this.entry);
    $.batchUpdate(this.el, () => {
      this.subview.render(content, fromCache);
      if (!fromCache) {
        this.addCopyButtons();
        this.addSaveButtons();
        this.addToc();
      } else {
        const toc = (
          /** @type {HTMLDetailsElement | null} */
          this.find("._page-toc")
        );
        if (toc) {
          toc.open = !app.settings.get("tocCollapsed");
        }
      }
    });
    this.addStudyBar();
    if (app.disabledDocs.findBy("slug", this.entry.doc.slug)) {
      this.hiddenView = new HiddenPage(this.el, this.entry);
    }
    setFaviconForDoc(this.entry.doc);
    this.delay(this.polyfillMathML);
    this.trigger("loaded");
  }
  /** Adds a copy button to each code block. */
  addCopyButtons() {
    if (!this.copyButton) {
      this.copyButton = document.createElement("button");
      this.copyButton.innerHTML = '<svg><use xlink:href="#icon-copy"/></svg>';
      this.copyButton.type = "button";
      this.copyButton.className = "_pre-clip";
      this.copyButton.title = "Copy to clipboard";
      this.copyButton.setAttribute("aria-label", "Copy to clipboard");
    }
    for (var el of this.findAllByTag("pre")) {
      el.appendChild(this.copyButton.cloneNode(true));
    }
  }
  /** Adds a button that keeps the code block in My Library. */
  addSaveButtons() {
    for (const el of this.findAllByTag("pre")) {
      if (el.closest("._learn-output")) {
        continue;
      }
      const button = document.createElement("button");
      button.innerHTML = '<svg><use xlink:href="#icon-save"/></svg>';
      button.type = "button";
      button.className = "_pre-save";
      button.title = "Save to My Library";
      button.setAttribute("aria-label", "Save to My Library");
      el.appendChild(button);
    }
  }
  /**
   * Puts the reading mode and the page's tools above it. The docs' own index
   * pages go without: there is nothing to study on them. A page that comes
   * from the cache has the bar it left with, which may be out of date.
   */
  addStudyBar() {
    this.find("._study")?.remove();
    if (this.entry.isIndex() || this.hasClass(_EntryPage.errorClass)) {
      return;
    }
    this.studyBar = new StudyBar(this.entry);
    this.prepend(this.studyBar);
    this.studyBar.render();
  }
  /**
   * Lists the page's sections at its top when it has enough of them. Headings
   * without an anchor get one, so that every entry can be linked to.
   */
  addToc() {
    const headings = [];
    for (const el of this.findAll("h2, h3, h4, h5, h6")) {
      if (
        /** @type {HTMLElement} */
        el.hidden || el.closest("._toc, blockquote, aside, table")
      ) {
        continue;
      }
      const text = el.textContent.replace(/\s+/g, " ").trim().replace(/\s+¶$/, "");
      if (text) {
        headings.push({ level: Number(el.tagName[1]), text, el });
      }
    }
    const picked = selectTocHeadings(headings);
    if (picked.length === 0) {
      return;
    }
    const taken = new Set(Array.from(this.findAll("[id]"), (el) => el.id));
    const items = picked.map((heading) => {
      let id = this.headingAnchor(heading.el);
      if (!id) {
        id = heading.el.id = tocId(heading.text, taken);
      }
      return { level: heading.level, text: heading.text, id };
    });
    const html = tocHtml(items, !!app.settings.get("tocCollapsed"));
    const title = this.find("h1");
    if (title) {
      title.insertAdjacentHTML("afterend", html);
    } else {
      this.el.insertAdjacentHTML("afterbegin", html);
    }
  }
  /**
   * Docs mark a section in different ways: an id on the heading, an empty
   * anchor inside it or just before it, or an id on the section it opens.
   *
   * @param {Element} heading
   * @returns {string} The id that brings the heading into view, or `""`.
   */
  headingAnchor(heading) {
    if (heading.id) {
      return heading.id;
    }
    const inner = heading.querySelector(":scope > a[id], :scope > [id]:empty");
    if (inner) {
      return inner.id;
    }
    const previous = heading.previousElementSibling;
    if (previous?.id && previous.matches(":empty")) {
      return previous.id;
    }
    const parent = heading.parentElement;
    if (parent && parent !== this.el && parent.id && parent.querySelector("h1, h2, h3, h4, h5, h6") === heading) {
      return parent.id;
    }
    return "";
  }
  /** Loads the MathML stylesheet, for browsers that don't render it natively. */
  polyfillMathML() {
    if (window.supportsMathML !== false || !!this.polyfilledMathML || !this.findByTag("math")) {
      return;
    }
    this.polyfilledMathML = true;
    $.append(
      document.head,
      `<link rel="stylesheet" href="${config.mathml_stylesheet}">`
    );
  }
  /**
   * @param {string} content
   * @returns {string} The HTML with the doc's own fixes applied.
   */
  prepareContent(content) {
    if (!this.entry.isIndex() || !this.entry.doc.links) {
      return content;
    }
    const links = Object.entries(this.entry.doc.links).map(([link, url]) => {
      return `<a href="${url}" class="_links-link">${_EntryPage.LINKS[link]}</a>`;
    });
    return `<p class="_links">${links.join("")}</p>${content}`;
  }
  /** Also tears down the doc's sub-view. */
  empty() {
    if (this.subview != null) {
      this.subview.deactivate();
    }
    this.subview = null;
    if (this.hiddenView != null) {
      this.hiddenView.deactivate();
    }
    this.hiddenView = null;
    if (this.studyBar != null) {
      this.studyBar.deactivate();
    }
    this.studyBar = null;
    this.resetClass();
    super.empty();
  }
  /** @returns {typeof BasePage | undefined} The views/pages class this doc needs. */
  subViewClass() {
    const type = this.entry.doc.type;
    return type && TYPE_PAGES[`${$.classify(type)}Page`] || BasePage;
  }
  /** @returns {string} */
  getTitle() {
    return this.entry.doc.fullName + (this.entry.isIndex() ? " documentation" : ` / ${this.entry.name}`);
  }
  /** Abandons a page still in flight when the route changes. */
  beforeRoute() {
    this.cache();
    this.abort();
  }
  /** @param {Context} context */
  onRoute(context) {
    if (!context.entry.isIndex()) {
      notebook.visit(StudyBar.pageRef(context.entry));
    }
    const isSameFile = context.entry.filePath() === this.entry?.filePath?.();
    this.entry = context.entry;
    if (!isSameFile) {
      this.restore() || this.load();
    }
  }
  /**
   * Fetches the entry's page, from the offline database or the network.
   *
   * @type {{ abort: () => void } | null}
   */
  xhr;
  /** Fetches the entry's page, from the offline database or the network. */
  load() {
    this.loading();
    this.xhr = this.entry.loadFile(
      (response) => this.onSuccess(response),
      () => this.onError()
    );
  }
  /** Cancels the request in flight, if any. */
  abort() {
    if (this.xhr) {
      this.xhr.abort();
      this.xhr = this.entry = null;
    }
  }
  /** @param {string} response The entry's HTML. */
  onSuccess(response) {
    if (!this.activated) {
      return;
    }
    this.xhr = null;
    this.render(this.prepareContent(response));
  }
  /** Shows the load error in place of the page. */
  onError() {
    this.xhr = null;
    this.render(this.tmpl("pageLoadError"));
    this.resetClass();
    this.addClass(this.statics().errorClass);
    if (app.serviceWorker != null) {
      app.serviceWorker.update();
    }
  }
  /** Keeps the rendered page in memory, evicting the oldest. */
  cache() {
    let path2;
    if (this.xhr || !this.entry || this.cacheMap[path2 = this.entry.filePath()]) {
      return;
    }
    this.cacheMap[path2] = this.el.innerHTML;
    this.cacheStack.push(path2);
    while (this.cacheStack.length > config.history_cache_size) {
      delete this.cacheMap[this.cacheStack.shift()];
    }
  }
  /** @returns {boolean | undefined} `true` when the page came from memory. */
  restore() {
    const path2 = this.entry.filePath();
    if (this.cacheMap[[path2]]) {
      this.render(this.cacheMap[path2], true);
      return true;
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const target = $.eventTarget(event);
    if (target.hasAttribute("data-retry")) {
      $.stopEvent(event);
      this.load();
    } else if (target.classList.contains("_pre-clip")) {
      $.stopEvent(event);
      navigator.clipboard.writeText(target.parentNode.textContent).then(
        () => target.classList.add("_pre-clip-success"),
        () => target.classList.add("_pre-clip-error")
      );
      setTimeout(() => target.className = "_pre-clip", 2e3);
    } else if (target.classList.contains("_pre-save")) {
      $.stopEvent(event);
      const pre = (
        /** @type {HTMLElement} */
        target.parentNode
      );
      const saved = notebook.toggleSnippet(
        StudyBar.pageRef(this.entry),
        pre.textContent,
        pre.getAttribute("data-language") || ""
      );
      target.classList.toggle("_pre-save-done", saved);
      target.title = saved ? "Saved. Select again to remove" : "Save to My Library";
    }
  }
  /** @returns {HTMLAnchorElement | undefined} The link to the entry on the documentation's own site. */
  originalLink() {
    const links = (
      /** @type {NodeListOf<HTMLAnchorElement>} */
      this.findAll("._attribution ._attribution-link")
    );
    return links[links.length - 1];
  }
  /** Copies the original page's link. */
  onAltC() {
    const link = this.originalLink();
    if (!link) {
      this.showTransientNotice("noOriginalLink");
      return;
    }
    if (!navigator.clipboard) {
      this.showTransientNotice("copyFailed");
      return;
    }
    navigator.clipboard.writeText(link.href + location2.hash).catch(() => {
      if (this.activated && link.isConnected) {
        this.showTransientNotice("copyFailed");
      }
    });
  }
  /** Opens the original page. */
  onAltO() {
    const link = this.originalLink();
    if (!link) {
      this.showTransientNotice("noOriginalLink");
      return;
    }
    this.delay(() => $.popup(link.href + location2.hash));
  }
  /** @param {string} type Names the notice template to show. */
  showTransientNotice(type) {
    this.hideTransientNotice();
    this.transientNotice = new Notice(type);
    this.transientNotice.addClass("_notice-transient");
    this.transientNoticeTimer = this.delay(this.hideTransientNotice, 3e3);
  }
  /** Takes the notice back off. */
  hideTransientNotice() {
    if (!this.transientNotice) {
      return;
    }
    clearTimeout(this.transientNoticeTimer);
    this.transientNotice.deactivate();
    this.transientNotice = null;
    this.transientNoticeTimer = null;
  }
};

// assets/javascripts/views/content/library_page.js
var LibraryPage = class extends View {
  static className = "_static";
  static events = {
    click: "onClick",
    change: "onChange"
  };
  /** Draws the page from what is stored now. */
  render() {
    this.html(this.tmpl("libraryPage", { data: notebook.read(), topics: this.topics() }));
    for (const el of this.findAll("pre[data-language]")) {
      el.classList.add(`language-${el.getAttribute("data-language")}`);
      Prism.highlightElement(el);
    }
  }
  /** @returns {Array<{ name: string, done: number, total: number }>} */
  topics() {
    if (!learn.doc) {
      return [];
    }
    const { progress } = notebook.read();
    const topics = /* @__PURE__ */ new Map();
    for (const page2 of learn.doc.learn) {
      const topic = topics.get(page2.category) || { name: page2.category, done: 0, total: 0 };
      topic.total++;
      if (progress[learn.doc.fullPath(page2.path)]?.status === "understood") {
        topic.done++;
      }
      topics.set(page2.category, topic);
    }
    return [...topics.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  /** @returns {string} */
  getTitle() {
    return "My Library";
  }
  /** @param {string} text Announced, and shown next to the buttons. */
  say(text) {
    this.find("._library-message").textContent = text;
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const button = $.eventTarget(event).closest("button");
    if (!button) {
      return;
    }
    const section2 = button.getAttribute("data-remove");
    if (section2) {
      $.stopEvent(event);
      if (section2 === "notes" && !confirm("Delete this note?")) {
        return;
      }
      notebook.remove(
        /** @type {any} */
        section2,
        button.getAttribute("data-id") ?? void 0
      );
      this.render();
      return;
    }
    switch (button.getAttribute("data-action")) {
      case "export":
        this.download(JSON.stringify(notebook.read(), null, 2), "application/json", "charandocs-library.json");
        break;
      case "export-notes":
        this.download(notebook.notesAsMarkdown(), "text/markdown", "charandocs-notes.md");
        break;
      case "clear":
        if (confirm("Delete all your bookmarks, notes, progress, saved code and history? This can't be undone.")) {
          notebook.clear();
          this.render();
          this.say("Your library was deleted.");
        }
        break;
    }
  }
  /**
   * @param {string} text
   * @param {string} type
   * @param {string} name
   */
  download(text, type, name) {
    $.download(new Blob([text], { type }), name);
  }
  /** @param {ViewInputEvent} event */
  async onChange(event) {
    const [file2] = event.target.files || [];
    if (event.target.name !== "import" || !file2) {
      return;
    }
    let imported = false;
    try {
      imported = notebook.import(JSON.parse(await file2.text()));
    } catch (error2) {
    }
    this.render();
    this.say(
      imported ? "Your library was imported and added to what was here." : "That file couldn't be imported. Choose a file made with Export library."
    );
  }
  /** @inheritdoc */
  onRoute() {
    this.render();
  }
};

// assets/javascripts/app/offline_backup.js
var OfflineBackup = class _OfflineBackup {
  static TYPE = "devdocs-offline";
  static VERSION = 1;
  static MIME_TYPE = "application/json";
  /**
   * @param {Doc[]} docs
   * @returns {string} The name to save the backup under.
   */
  filename(docs) {
    const date = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const name = docs.length === 1 ? docs[0].slug : "offline";
    return `devdocs-${name}-${date}.json`;
  }
  /**
   * Calls back with a Blob containing every installed doc among `docs`, and
   * the number of docs it holds. Docs that aren't installed are skipped.
   *
   * @param {Doc[]} docs
   * @param {(doc: unknown, i: number, total: number) => void} onProgress
   * @param {(blob: Blob, count: number) => void} onSuccess
   * @param {(reason: string) => void} onError
   */
  export(docs, onProgress, onSuccess, onError) {
    const chunks = [
      `{"type":"${_OfflineBackup.TYPE}","version":${_OfflineBackup.VERSION},"date":"${(/* @__PURE__ */ new Date()).toISOString()}","docs":[`
    ];
    let count = 0;
    let i2 = 0;
    var next = () => {
      const doc = docs[i2++];
      if (!doc) {
        if (count === 0) {
          onError("empty");
          return;
        }
        chunks.push("]}");
        onSuccess(new Blob(chunks, { type: _OfflineBackup.MIME_TYPE }), count);
        return;
      }
      onProgress(doc, i2, docs.length);
      app.db.dump(doc, (result) => {
        if (!result) {
          setTimeout(next, 0);
          return;
        }
        app.db.loadIndex(doc, result.mtime, (index2) => {
          chunks.push(
            (count++ === 0 ? "" : ",") + JSON.stringify(this.serializeDoc(doc, result, index2))
          );
          setTimeout(next, 0);
        });
      });
    };
    next();
  }
  /**
   * @param {Doc} doc
   * @param {{ mtime: number, data: unknown }} result The doc's stored database.
   * @param {unknown} [index] The doc's entry index, when one was cached.
   * @returns {unknown} One entry of the backup's `docs` array.
   */
  serializeDoc(doc, result, index2) {
    const entry = { slug: doc.slug, mtime: result.mtime, db: result.data };
    if (index2 !== void 0) {
      entry.index = index2;
    }
    return entry;
  }
  /**
   * Reads a backup file and stores the docs it holds.
   *
   * @param {File | null} file
   * @param {(doc: unknown, i: number, total: number) => void} onProgress
   * @param {(summary: ImportSummary) => void} onSuccess
   * @param {(reason: string, skipped?: string[]) => void} onError
   */
  import(file2, onProgress, onSuccess, onError) {
    if (!file2 || file2.type && file2.type !== _OfflineBackup.MIME_TYPE) {
      onError("invalid");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const data = (() => {
        try {
          return JSON.parse(
            /** @type {string} */
            reader.result
          );
        } catch (error2) {
        }
      })();
      if (!data || data.type !== _OfflineBackup.TYPE || !Array.isArray(data.docs)) {
        onError("invalid");
        return;
      }
      if (data.version > _OfflineBackup.VERSION) {
        onError("version");
        return;
      }
      this.importDocs(data.docs, onProgress, onSuccess, onError);
    };
    reader.onerror = () => onError("invalid");
    reader.readAsText(file2);
  }
  /**
   * Stores each valid entry, one at a time.
   *
   * @param {unknown[]} entries The backup's `docs` array, not yet validated.
   * @param {(doc: unknown, i: number, total: number) => void} onProgress
   * @param {(summary: ImportSummary) => void} onSuccess
   * @param {(reason: string, skipped?: string[]) => void} onError
   */
  importDocs(entries, onProgress, onSuccess, onError) {
    const queue = [];
    const skipped = [];
    for (var entry of entries) {
      var doc = this.isValidEntry(entry) && this.findDoc(entry.slug);
      if (doc) {
        queue.push([doc, entry]);
      } else {
        const slug = (
          /** @type {{ slug?: unknown }} */
          entry?.slug
        );
        skipped.push(typeof slug === "string" ? slug : "?");
      }
    }
    if (queue.length === 0) {
      onError("unknown", skipped);
      return;
    }
    const enabled = this.enableDocs(queue.map(([doc2]) => doc2));
    const total = queue.length;
    const imported = [];
    const failed = [];
    let i2 = 0;
    var next = () => {
      const item = queue[i2++];
      if (!item) {
        onSuccess({ docs: imported, skipped, failed, enabled });
        return;
      }
      const [doc2, entry2] = item;
      const mtime = entry2.mtime;
      onProgress(doc2, i2, total);
      app.db.store(
        doc2,
        entry2.db,
        mtime,
        () => {
          if (this.isValidIndex(entry2.index)) {
            app.db.storeIndex(doc2, mtime, entry2.index);
          }
          imported.push(doc2);
          setTimeout(next, 0);
        },
        () => {
          failed.push(doc2.slug);
          setTimeout(next, 0);
        }
      );
    };
    next();
  }
  /**
   * Storing a doc clears whatever was installed before it, so an entry that
   * isn't usable has to be rejected rather than wipe a working installation.
   * The index page is what DB#checkForCorruptedDocs looks for.
   *
   * @param {unknown} entry Straight out of the file.
   * @returns {entry is BackupEntry} Narrows the entry for the caller.
   */
  isValidEntry(entry) {
    const e = (
      /** @type {BackupEntry} */
      entry
    );
    return e != null && typeof e.slug === "string" && Number.isSafeInteger(e.mtime) && e.mtime > 0 && e.db?.constructor === Object && typeof e.db.index === "string" && e.db.index.length > 0;
  }
  /**
   * @param {unknown} index
   * @returns {index is { entries: unknown[], types: unknown[] }} Whether the
   *   entry carries a usable index file.
   */
  isValidIndex(index2) {
    const i2 = (
      /** @type {{ entries: unknown, types: unknown }} */
      index2
    );
    return i2?.constructor === Object && Array.isArray(i2.entries) && Array.isArray(i2.types);
  }
  /**
   * @param {string} slug
   * @returns {Doc | undefined} The doc, enabled or not.
   */
  findDoc(slug) {
    return app.docs.findBy("slug", slug) || app.disabledDocs.findBy("slug", slug);
  }
  /**
   * Enabling the docs up-front is what makes their object stores exist: the
   * schema bump triggers DB#onUpgradeNeeded, which only creates stores for the
   * enabled docs.
   *
   * @param {Doc[]} docs
   * @returns {number} How many docs weren't enabled before.
   */
  enableDocs(docs) {
    let enabled = 0;
    for (var doc of docs) {
      if (app.docs.contains(doc)) {
        continue;
      }
      app.disabledDocs.remove(doc);
      app.docs.add(doc);
      enabled += 1;
    }
    if (enabled > 0) {
      app.docs.sort();
      app.saveDocs();
    }
    return enabled;
  }
};

// assets/javascripts/views/content/offline_page.js
var OfflinePage = class extends View {
  static className = "_static";
  static events = {
    click: "onClick",
    change: "onChange"
  };
  /** Also empties the table. */
  deactivate() {
    if (super.deactivate()) {
      this.empty();
    }
  }
  /** Rebuilds the table from the docs and their install statuses. */
  render() {
    if (app.storageBlocked) {
      this.html(this.tmpl("offlineError", "storage_blocked"));
      return;
    }
    app.docs.getInstallStatuses((statuses) => {
      if (!this.activated) {
        return;
      }
      if (statuses === false) {
        this.html(this.tmpl("offlineError", app.db.reason, app.db.error));
      } else {
        this.checkPersistence((hasPersistence, isPersistent) => {
          if (!this.activated) {
            return;
          }
          let html = "";
          for (var doc of app.docs.all()) {
            html += this.renderDoc(doc, statuses[doc.slug]);
          }
          this.html(
            this.tmpl("offlinePage", html, hasPersistence, isPersistent)
          );
          this.refreshLinks();
        });
      }
    });
  }
  /**
   * @param {Doc} doc
   * @param {InstallStatus} status
   */
  renderDoc(doc, status) {
    return render("offlineDoc", doc, status);
  }
  /** @returns {string} */
  getTitle() {
    return "Offline";
  }
  /** Re-reads the install statuses and rebuilds the table. */
  refreshLinks() {
    for (var action of ["install", "update", "uninstall"]) {
      this.find(`[data-action-all='${action}']`).classList[this.find(`[data-action='${action}']`) ? "add" : "remove"]("_show");
    }
  }
  /**
   * @param {HTMLElement} el A node inside a row.
   * @returns {Doc | undefined} The row's doc.
   */
  docByEl(el) {
    let slug;
    while (!(slug = el.getAttribute("data-slug"))) {
      el = el.parentElement;
    }
    return app.docs.findBy("slug", slug);
  }
  /**
   * @param {Doc} doc
   * @returns {HTMLElement} The doc's row.
   */
  docEl(doc) {
    return this.find(`[data-slug='${doc.slug}']`);
  }
  /** @param {unknown} context */
  onRoute(context) {
    this.render();
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    let el = $.eventTarget(event);
    let action = el.getAttribute("data-action");
    if (action === "export") {
      this.exportDoc(this.docByEl(el), el);
    } else if (action) {
      const doc = this.docByEl(el);
      if (action === "update") {
        action = "install";
      }
      doc[action](
        this.onInstallSuccess.bind(this, doc),
        this.onInstallError.bind(this, doc),
        this.onInstallProgress.bind(this, doc)
      );
      el.parentElement.innerHTML = `${el.textContent.replace(/e$/, "")}ing…`;
    } else if (action = el.getAttribute("data-action-all") || el.parentElement.getAttribute("data-action-all")) {
      if (action === "uninstall" && !window.confirm("Uninstall all docs?")) {
        return;
      }
      app.db.migrate();
      for (el of Array.from(this.findAll(`[data-action='${action}']`))) {
        $.click(el);
      }
    } else if (el.hasAttribute("data-enable-persistence")) {
      this.requestPersistence();
    } else if (el.hasAttribute("data-export-docs")) {
      this.exportDocs(app.docs.all());
    }
  }
  /** @param {Doc} doc */
  onInstallSuccess(doc) {
    if (!this.activated) {
      return;
    }
    doc.getInstallStatus((status) => {
      if (!this.activated) {
        return;
      }
      const el = this.docEl(doc);
      if (el) {
        el.outerHTML = this.renderDoc(doc, status);
        $.highlight(el, { className: "_highlight" });
        this.refreshLinks();
      }
    });
  }
  /** @param {Doc} doc */
  onInstallError(doc) {
    if (!this.activated) {
      return;
    }
    const el = this.docEl(doc);
    if (el) {
      el.lastElementChild.textContent = "Error";
    }
  }
  /**
   * @param {Doc} doc
   * @param {ProgressEvent} event
   */
  onInstallProgress(doc, event) {
    if (!this.activated || !event.lengthComputable) {
      return;
    }
    const el = this.docEl(doc);
    if (el) {
      const percentage = Math.round(event.loaded * 100 / event.total);
      el.lastElementChild.textContent = el.lastElementChild.textContent.replace(
        /(\s.+)?$/,
        ` (${percentage}%)`
      );
    }
  }
  /** @param {ViewInputEvent} event */
  onChange(event) {
    if (event.target.name === "autoUpdate") {
      app.settings.set("manualUpdate", !event.target.checked);
    } else if (event.target.name === "autoInstall") {
      app.settings.set("autoInstall", event.target.checked);
    } else if (event.target.name === "importDocs") {
      this.importDocs(event.target);
    }
  }
  /** Exports every installed doc to a file. */
  backup() {
    return this._backup || (this._backup = new OfflineBackup());
  }
  // Exports `docs` into a single file. Returns false when another backup is
  // already running, in which case `onDone` is never called.
  /**
   * @param {Doc[]} docs
   * @param {(success: boolean) => void} [onDone]
   * @returns {boolean} Whether the export started; it doesn't while one is
   *   already running.
   */
  exportDocs(docs, onDone) {
    if (this.backingUp) {
      return false;
    }
    this.backingUp = true;
    const backup = this.backup();
    const done = (html, isError, success) => {
      this.backingUp = false;
      if (!this.activated) {
        return;
      }
      this.setBackupStatus(html, isError);
      if (onDone) {
        onDone(success);
      }
    };
    backup.export(
      docs,
      (doc, i2, total) => this.setBackupStatus(
        this.tmpl("backupProgress", "Exporting", doc, i2, total)
      ),
      (blob, count) => {
        $.download(blob, backup.filename(docs));
        done(this.tmpl("backupExported", count), false, true);
      },
      () => done(this.tmpl("backupError", "empty"), true, false)
    );
    return true;
  }
  /**
   * @param {Doc} doc
   * @param {HTMLElement} el The doc's row.
   */
  exportDoc(doc, el) {
    const started = this.exportDocs(
      [doc],
      (success) => success ? this.onInstallSuccess(doc) : this.onInstallError(doc)
    );
    if (started) {
      el.parentElement.innerHTML = "Exporting…";
    }
  }
  /** @param {HTMLInputElement} input The file field the backup was chosen with. */
  importDocs(input) {
    const file2 = input.files[0];
    input.value = "";
    if (this.backingUp) {
      return;
    }
    this.backingUp = true;
    this.backup().import(
      file2,
      (doc, i2, total) => this.setBackupStatus(
        this.tmpl("backupProgress", "Importing", doc, i2, total)
      ),
      (result) => {
        this.backingUp = false;
        if (result.enabled > 0) {
          this.delay(() => app.reboot(), this.activated ? 2e3 : 0);
        }
        if (!this.activated) {
          return;
        }
        this.setBackupStatus(
          this.tmpl("backupImported", result),
          result.failed.length > 0
        );
        if (result.enabled === 0) {
          for (var doc of result.docs) {
            this.onInstallSuccess(doc);
          }
        }
      },
      (reason) => {
        this.backingUp = false;
        this.setBackupStatus(this.tmpl("backupError", reason), true);
      }
    );
  }
  /**
   * @param {string} html
   * @param {boolean} [isError]
   */
  setBackupStatus(html, isError) {
    const el = this.find("#_offline-backup-status");
    if (el) {
      el.innerHTML = `<p class="_note${isError ? " _note-red" : ""}">${html}`;
    }
  }
  /** @param {(hasPersistence: boolean, isPersistent: boolean) => void} callback */
  checkPersistence(callback) {
    if (navigator.storage && navigator.storage.persisted) {
      navigator.storage.persisted().then((persisted) => callback(true, persisted)).catch(() => callback(false, false));
    } else {
      callback(false, false);
    }
  }
  /** Asks the browser not to evict the offline data. */
  requestPersistence() {
    navigator.storage.persist().then((success) => this.onPersistenceRequestCompleted(success)).catch(
      (exception) => this.onPersistenceRequestCompleted(false, exception)
    );
  }
  /**
   * @param {boolean} success
   * @param {unknown} [exception]
   */
  onPersistenceRequestCompleted(success, exception) {
    if (!this.activated) {
      return;
    }
    const note = this.find("#_offline-persistence-note");
    if (!note) {
      return;
    }
    note.innerHTML = success ? "" : this.tmpl("persistenceError", exception);
  }
};

// assets/javascripts/views/content/root_page.js
var RootPage = class extends View {
  static events = { click: "onClick" };
  /** @inheritdoc */
  init() {
    if (!this.isHidden()) {
      this.setHidden(false);
    }
    this.render();
  }
  /** Shows whichever of the introduction and the splash belongs here. */
  render() {
    this.empty();
    const tmpl = app.isAndroidWebview() ? "androidWarning" : this.isHidden() ? "splash" : app.isMobile() ? "mobileIntro" : "intro";
    this.append(this.tmpl(tmpl));
  }
  /** Dismisses the introduction for good. */
  hideIntro() {
    this.setHidden(true);
    this.render();
  }
  /** @param {boolean} value */
  setHidden(value2) {
    app.settings.set("hideIntro", value2);
  }
  /** @returns {boolean} Whether the introduction has been dismissed. */
  isHidden() {
    return app.isSingleDoc() || !!app.settings.get("hideIntro");
  }
  /** @inheritdoc */
  onRoute() {
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if ($.eventTarget(event).hasAttribute("data-hide-intro")) {
      $.stopEvent(event);
      this.hideIntro();
    }
  }
};

// assets/javascripts/views/content/settings_page.js
var SettingsPage = class extends View {
  static className = "_static";
  static events = {
    click: "onClick",
    change: "onChange",
    keydown: "onKeydown"
  };
  /** Rebuilds the form from the stored preferences. */
  render() {
    this.html(this.tmpl("settingsPage", this.currentSettings()));
  }
  /** @returns {Record<string, unknown>} The values the form should show. */
  currentSettings() {
    const settings = {};
    settings.theme = app.settings.get("theme");
    settings.readingMode = app.settings.get("readingMode");
    settings.smoothScroll = !app.settings.get("fastScroll");
    settings.arrowScroll = app.settings.get("arrowScroll");
    settings.noAutofocus = app.settings.get("noAutofocus");
    settings.autoLatestVersion = app.settings.get("autoLatestVersion");
    settings.analyticsConsent = app.settings.get("analyticsConsent");
    settings.spaceScroll = app.settings.get("spaceScroll");
    settings.spaceTimeout = app.settings.get("spaceTimeout");
    settings.noDocSpecificIcon = app.settings.get("noDocSpecificIcon");
    settings.listPageSize = app.settings.get("listPageSize");
    settings.baseFont = app.settings.get("baseFont");
    settings.monoFont = app.settings.get("monoFont");
    settings.customCss = app.settings.get("customCss");
    settings.autoSupported = app.settings.autoSupported;
    for (var layout of Settings.LAYOUTS) {
      settings[layout] = app.settings.hasLayout(layout);
    }
    return settings;
  }
  /** @returns {string} */
  getTitle() {
    return "Preferences";
  }
  /** @param {string} value */
  setTheme(value2) {
    app.settings.set("theme", value2);
  }
  /**
   * @param {string} layout
   * @param {boolean} enable
   */
  toggleLayout(layout, enable) {
    app.settings.setLayout(layout, enable);
  }
  /** @param {boolean} enable */
  toggleSmoothScroll(enable) {
    app.settings.set("fastScroll", !enable);
  }
  /** @param {boolean} enable Clears the analytics cookies when turned off. */
  toggleAnalyticsConsent(enable) {
    app.settings.set("analyticsConsent", enable ? 1 : 0);
    if (!enable) {
      resetAnalytics();
    }
  }
  /** @param {boolean} enable */
  toggleSpaceScroll(enable) {
    app.settings.set("spaceScroll", enable ? 1 : 0);
  }
  /**
   * @param {string | number} value In seconds. Comes straight off the field,
   *   so it is a string; the store keeps it as one and the reader coerces.
   */
  setScrollTimeout(value2) {
    return app.settings.set("spaceTimeout", value2);
  }
  /**
   * @param {keyof SettingsValues} name
   * @param {boolean} enable
   */
  toggle(name, enable) {
    app.settings.set(name, enable);
  }
  /** Saves the preferences to a file. */
  export() {
    const data = new Blob([JSON.stringify(app.settings.export())], {
      type: "application/json"
    });
    $.download(data, "charandocs.json");
  }
  /**
   * Replaces the preferences with the contents of a file.
   *
   * @param {File} file
   * @param {HTMLInputElement} input The file field, reset once the import is done.
   */
  import(file2, input) {
    if (!file2 || file2.type !== "application/json") {
      new Notif("ImportInvalid", { autoHide: false });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = function() {
      const data = (() => {
        try {
          return JSON.parse(
            /** @type {string} */
            reader.result
          );
        } catch (error2) {
        }
      })();
      if (!data || data.constructor !== Object) {
        new Notif("ImportInvalid", { autoHide: false });
        return;
      }
      app.settings.import(data);
      $.trigger(input.form, "import");
    };
    reader.readAsText(file2);
  }
  /** @param {ViewInputEvent} event */
  onChange(event) {
    const input = event.target;
    switch (input.name) {
      case "theme":
        this.setTheme(input.value);
        break;
      case "readingMode":
        app.settings.set("readingMode", input.value);
        break;
      case "layout":
        this.toggleLayout(input.value, input.checked);
        break;
      case "smoothScroll":
        this.toggleSmoothScroll(input.checked);
        break;
      case "import":
        this.import(input.files[0], input);
        break;
      case "analyticsConsent":
        this.toggleAnalyticsConsent(input.checked);
        break;
      case "spaceScroll":
        this.toggleSpaceScroll(input.checked);
        break;
      case "spaceTimeout":
        this.setScrollTimeout(input.value);
        break;
      case "baseFont":
      case "monoFont":
        app.settings.setFont(input.name, input.value);
        break;
      case "customCss":
        app.settings.setCustomCss(input.value);
        break;
      case "listPageSize":
        app.settings.set("listPageSize", Math.max(0, parseInt(input.value) || 0));
        break;
      default:
        this.toggle(
          /** @type {keyof SettingsValues} */
          input.name,
          input.checked
        );
    }
  }
  /**
   * Keeps the keyboard shortcuts out of the CSS field, where Enter and the
   * arrow keys edit the text.
   *
   * @param {ViewKeyboardEvent} event
   */
  onKeydown(event) {
    if (event.target.tagName === "TEXTAREA") {
      event.stopPropagation();
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const target = $.eventTarget(event);
    switch (target.getAttribute("data-action")) {
      case "export":
        $.stopEvent(event);
        this.export();
        break;
    }
  }
  /** @param {unknown} context */
  onRoute(context) {
    this.render();
  }
};

// assets/javascripts/views/content/static_page.js
var StaticPage = class extends View {
  static className = "_static";
  static titles = {
    about: "About",
    news: "News",
    help: "User Guide",
    notFound: "404"
  };
  /** Also forgets which page was shown. */
  deactivate() {
    if (super.deactivate()) {
      this.empty();
      this.page = null;
    }
  }
  /** @param {string} page One of the keys of `titles`. */
  render(page2) {
    this.page = page2;
    this.html(this.tmpl(`${this.page}Page`));
  }
  /** @returns {string} */
  getTitle() {
    return this.statics().titles[this.page];
  }
  /** @param {Context} context */
  onRoute(context) {
    this.render(context.page || "notFound");
  }
};

// assets/javascripts/views/content/type_page.js
var TypePage = class extends View {
  static className = "_page";
  /** Also forgets which type was shown. */
  deactivate() {
    if (super.deactivate()) {
      this.empty();
      this.type = null;
    }
  }
  /** @param {Type} type */
  render(type) {
    this.type = type;
    this.html(this.tmpl("typePage", this.type));
    setFaviconForDoc(this.type.doc);
  }
  /** @returns {string} */
  getTitle() {
    return `${this.type.doc.fullName} / ${this.type.name}`;
  }
  /** @param {Context} context */
  onRoute(context) {
    this.render(context.type);
  }
};

// assets/javascripts/views/content/content.js
var Content = class extends View {
  static el = "._content";
  static loadingClass = "_content-loading";
  static events = { click: "onClick" };
  static shortcuts = {
    altUp: "scrollStepUp",
    altDown: "scrollStepDown",
    pageUp: "scrollPageUp",
    pageDown: "scrollPageDown",
    pageTop: "scrollToTop",
    pageBottom: "scrollToBottom",
    altF: "onAltF"
  };
  static routes = {
    before: "beforeRoute",
    after: "afterRoute"
  };
  /** @inheritdoc */
  init() {
    this.scrollEl = app.isMobile() ? (
      /** @type {HTMLElement} */
      document.scrollingElement || document.body
    ) : this.el;
    this.scrollMap = {};
    this.scrollStack = [];
    this.rootPage = new RootPage();
    this.staticPage = new StaticPage();
    this.settingsPage = new SettingsPage();
    this.offlinePage = new OfflinePage();
    this.libraryPage = new LibraryPage();
    this.typePage = new TypePage();
    this.entryPage = new EntryPage();
    this.entryPage.on("loading", () => this.onEntryLoading()).on("loaded", () => this.onEntryLoaded());
    app.on("ready", () => this.onReady()).on("bootError", () => this.onBootError());
  }
  /** @param {View} view The page to show, replacing whatever is there. */
  show(view) {
    this.hideLoading();
    if (view !== this.view) {
      if (this.view != null) {
        this.view.deactivate();
      }
      this.html(this.view = view);
      this.view.activate();
    }
  }
  /** Marks the pane as waiting for a page. */
  showLoading() {
    this.addClass(this.statics().loadingClass);
  }
  /** @returns {boolean} */
  isLoading() {
    return this.el.classList.contains(this.statics().loadingClass);
  }
  /** Clears the loading state. */
  hideLoading() {
    this.removeClass(this.statics().loadingClass);
  }
  /** @param {number} [value] The offset to jump to. Defaults to the top. */
  scrollTo(value2) {
    this.scrollEl.scrollTop = value2 || 0;
  }
  /** @param {number} value The offset to animate to. */
  smoothScrollTo(value2) {
    if (app.settings.get("fastScroll")) {
      this.scrollTo(value2);
    } else {
      $.smoothScroll(this.scrollEl, value2 || 0);
    }
  }
  /** @param {number} n How far to scroll, in pixels. */
  scrollBy(n) {
    this.smoothScrollTo(this.scrollEl.scrollTop + n);
  }
  /** Scrolls to the top of the page. */
  scrollToTop() {
    this.smoothScrollTo(0);
  }
  /** Scrolls to the bottom of the page. */
  scrollToBottom() {
    this.smoothScrollTo(this.scrollEl.scrollHeight);
  }
  /** Scrolls up by a small step. */
  scrollStepUp() {
    this.scrollBy(-80);
  }
  /** Scrolls down by a small step. */
  scrollStepDown() {
    this.scrollBy(80);
  }
  /** Scrolls up by most of a viewport. */
  scrollPageUp() {
    this.scrollBy(40 - this.scrollEl.clientHeight);
  }
  /** Scrolls down by most of a viewport. */
  scrollPageDown() {
    this.scrollBy(this.scrollEl.clientHeight - 40);
  }
  /** Brings the element named by the URL hash into view. */
  scrollToTarget() {
    let el;
    if (this.routeCtx.hash && (el = this.findTargetByHash(this.routeCtx.hash))) {
      $.scrollToWithImageLock(
        /** @type {HTMLElement} */
        el,
        this.scrollEl,
        "top",
        {
          margin: this.scrollEl === this.el ? 0 : $.offset(this.el).top
        }
      );
      $.openDetailsAncestors(el);
      $.highlight(el, { className: "_highlight" });
    } else {
      this.scrollTo(this.scrollMap[this.routeCtx.state.id]);
    }
  }
  /** Shows the first page once the docs have loaded. */
  onReady() {
    this.hideLoading();
  }
  /** Shows the boot error in place of a page. */
  onBootError() {
    this.hideLoading();
    this.html(this.tmpl("bootError"));
  }
  /** Marks the pane as waiting while an entry's page is fetched. */
  onEntryLoading() {
    this.showLoading();
    if (this.scrollToTargetTimeout) {
      clearTimeout(this.scrollToTargetTimeout);
      this.scrollToTargetTimeout = null;
    }
  }
  /** Clears the loading state once the entry has arrived. */
  onEntryLoaded() {
    this.hideLoading();
    if (this.scrollToTargetTimeout) {
      clearTimeout(this.scrollToTargetTimeout);
      this.scrollToTargetTimeout = null;
    }
    this.scrollToTarget();
  }
  /** @param {Context} context */
  beforeRoute(context) {
    this.cacheScrollPosition(context);
    if (!this.scrollMap[context.state.id] && !context.hash) {
      this.scrollToTop();
    }
    this.routeCtx = context;
    this.scrollToTargetTimeout = this.delay(this.scrollToTarget);
  }
  /**
   * Records where the page being left was scrolled to, against its history
   * entry, so that going back restores it.
   *
   * @param {Context} context
   */
  cacheScrollPosition(context) {
    if (!this.routeCtx || this.routeCtx.hash) {
      return;
    }
    if (this.routeCtx.path === "/") {
      return;
    }
    if (context?.state.id === this.routeCtx.state.id) {
      return;
    }
    if (this.scrollMap[this.routeCtx.state.id] == null) {
      this.scrollStack.push(this.routeCtx.state.id);
      while (this.scrollStack.length > config.history_cache_size) {
        delete this.scrollMap[this.scrollStack.shift()];
      }
    }
    this.scrollMap[this.routeCtx.state.id] = this.scrollEl.scrollTop;
  }
  /**
   * @param {string} route
   * @param {unknown} context
   */
  afterRoute(route, context) {
    if (route !== "entry" && route !== "type") {
      resetFavicon();
    }
    switch (route) {
      case "root":
        this.show(this.rootPage);
        break;
      case "entry":
        this.show(this.entryPage);
        break;
      case "type":
        this.show(this.typePage);
        break;
      case "settings":
        this.show(this.settingsPage);
        break;
      case "offline":
        this.show(this.offlinePage);
        break;
      case "library":
        this.show(this.libraryPage);
        break;
      default:
        this.show(this.staticPage);
    }
    this.view.onRoute(context);
    app.document.setTitle(
      typeof this.view.getTitle === "function" ? this.view.getTitle() : void 0
    );
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const link = $.closestLink($.eventTarget(event), this.el);
    if (link && this.isExternalUrl(link.getAttribute("href"))) {
      $.stopEvent(event);
      $.popup(link);
    }
  }
  /**
   * Lets the browser's own find-in-page through.
   *
   * @param {ViewKeyboardEvent} event
   */
  onAltF(event) {
    if (!document.activeElement || !$.hasChild(this.el, document.activeElement)) {
      this.find("a:not(:empty)")?.focus();
      return $.stopEvent(event);
    }
  }
  /**
   * @param {string} hash Including the leading `#`.
   * @returns {unknown} The element the hash points at, or `undefined`.
   */
  findTargetByHash(hash) {
    let el = (() => {
      try {
        return $.id(decodeURIComponent(hash));
      } catch (error2) {
      }
    })();
    if (!el) {
      el = (() => {
        try {
          return $.id(hash);
        } catch (error1) {
        }
      })();
    }
    return el;
  }
  /**
   * @param {string} url
   * @returns {boolean} Whether the URL leaves the app.
   */
  isExternalUrl(url) {
    return url?.startsWith("http:") || url?.startsWith("https:");
  }
};

// assets/javascripts/views/layout/menu.js
var Menu = class extends View {
  static el = "._menu";
  static activeClass = "active";
  static events = { click: "onClick" };
  /** @inheritdoc */
  init() {
    $.on(document.body, "click", (event) => this.onGlobalClick(event));
  }
  /**
   * Drops the focus ring after following a link.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    const target = $.eventTarget(event);
    if (target.tagName === "A") {
      target.blur();
    }
  }
  /** @param {ViewMouseEvent} event */
  onGlobalClick(event) {
    if (event.which !== 1) {
      return;
    }
    if (typeof event.target.hasAttribute === "function" ? event.target.hasAttribute("data-toggle-menu") : void 0) {
      this.toggleClass(this.statics().activeClass);
    } else if (this.hasClass(this.statics().activeClass)) {
      this.removeClass(this.statics().activeClass);
    }
  }
};

// assets/javascripts/views/list/list_select.js
var ListSelect = class extends View {
  static activeClass = "active";
  static events = { click: "onClick" };
  /** Also clears the selection. */
  deactivate() {
    if (super.deactivate()) {
      this.deselect();
    }
  }
  /** @param {HTMLElement} el The row to select, deselecting whatever was selected. */
  select(el) {
    this.deselect();
    if (el) {
      el.classList.add(this.statics().activeClass);
      $.trigger(el, "select");
    }
  }
  /** Clears the selection. */
  deselect() {
    const selection = this.getSelection();
    if (selection) {
      selection.classList.remove(this.statics().activeClass);
      $.trigger(selection, "deselect");
    }
  }
  /** @param {string} href */
  selectByHref(href) {
    if (this.getSelection()?.getAttribute("href") !== href) {
      this.select(this.find(`a[href='${href}']`));
    }
  }
  /** Selects the row pointing at the current page. */
  selectCurrent() {
    this.selectByHref(location2.pathname + location2.hash);
  }
  /** @returns {HTMLElement | undefined} The selected row. */
  getSelection() {
    return this.findByClass(this.statics().activeClass);
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.which !== 1 || event.metaKey || event.ctrlKey) {
      return;
    }
    const target = $.eventTarget(event);
    if (target.tagName === "A") {
      this.select(target);
    }
  }
};

// assets/javascripts/views/list/list_focus.js
var asElement = (node) => (
  /** @type {HTMLElement | null} */
  node
);
var ListFocus = class extends View {
  static activeClass = "focus";
  static events = { click: "onClick" };
  static shortcuts = {
    up: "onUp",
    down: "onDown",
    left: "onLeft",
    enter: "onEnter",
    superEnter: "onSuperEnter",
    superShiftUp: "onSuperShiftUp",
    superShiftDown: "onSuperShiftDown",
    escape: "blur"
  };
  /** @param {HTMLElement} [el] The list to navigate. */
  constructor(el) {
    super(el);
    this.focusOnNextFrame = (el2) => requestAnimationFrame(() => this.focus(el2));
    this.previewOnNextFrame = (el2) => requestAnimationFrame(() => this.preview(el2));
  }
  /**
   * @param {HTMLElement} el The row to focus.
   * @param {{ silent?: boolean }} [options] Pass `silent` to move without emitting `focus`.
   */
  focus(el, options) {
    if (options == null) {
      options = {};
    }
    if (el && !el.classList.contains(this.statics().activeClass)) {
      this.blur();
      el.classList.add(this.statics().activeClass);
      if (options.silent !== true) {
        $.trigger(el, "focus");
      }
    }
  }
  /**
   * Focuses a row and renders it right away, without leaving a history entry
   * behind so that scanning through a list doesn't fill up the back button.
   *
   * @param {HTMLElement} el The row to focus and render.
   */
  preview(el) {
    if (!el) {
      return;
    }
    this.focus(el);
    const href = el.getAttribute("href");
    if (href && href !== location2.pathname + location2.hash) {
      app.router.replace(href);
    }
  }
  /** Clears the focus. */
  blur() {
    const cursor = this.getCursor();
    if (cursor) {
      cursor.classList.remove(this.statics().activeClass);
      $.trigger(cursor, "blur");
    }
  }
  /** @returns {HTMLElement | undefined} The focused row, or the selected one when nothing is focused. */
  getCursor() {
    return this.findByClass(this.statics().activeClass) || this.findByClass(ListSelect.activeClass);
  }
  /**
   * @param {HTMLElement | null} cursor
   * @returns {HTMLElement | null | undefined} The row after `cursor`, descending into expanded sub-lists.
   */
  findNext(cursor) {
    const next = asElement(cursor.nextSibling);
    if (next) {
      if (next.tagName === "A") {
        return next;
      } else if (next.tagName === "SPAN") {
        $.click(next);
        return this.findNext(cursor);
      } else if (next.tagName === "DIV") {
        if (cursor.className.includes(" open")) {
          return this.findFirst(next) || this.findNext(next);
        } else {
          return this.findNext(next);
        }
      } else if (next.tagName === "H6") {
        return this.findNext(next);
      }
    } else if (cursor.parentNode !== this.el) {
      return this.findNext(asElement(cursor.parentNode));
    }
  }
  /**
   * @param {HTMLElement | null} cursor
   * @returns {HTMLElement | null | undefined} The first row of the sub-list under `cursor`.
   */
  findFirst(cursor) {
    const first = asElement(cursor.firstChild);
    if (!first) {
      return;
    }
    if (first.tagName === "A") {
      return first;
    } else if (first.tagName === "SPAN") {
      $.click(first);
      return this.findFirst(cursor);
    }
  }
  /**
   * @param {HTMLElement | null} cursor
   * @returns {HTMLElement | null | undefined} The row before `cursor`, descending into expanded sub-lists.
   */
  findPrev(cursor) {
    const prev = asElement(cursor.previousSibling);
    if (prev) {
      if (prev.tagName === "A") {
        return prev;
      } else if (prev.tagName === "SPAN") {
        $.click(prev);
        return this.findPrev(cursor);
      } else if (prev.tagName === "DIV") {
        if (asElement(prev.previousSibling)?.className.includes("open")) {
          return this.findLast(prev) || this.findPrev(prev);
        } else {
          return this.findPrev(prev);
        }
      } else if (prev.tagName === "H6") {
        return this.findPrev(prev);
      }
    } else if (cursor.parentNode !== this.el) {
      return this.findPrev(asElement(cursor.parentNode));
    }
  }
  /**
   * @param {HTMLElement | null} cursor
   * @returns {HTMLElement | null | undefined} The last row of the sub-list under `cursor`.
   */
  findLast(cursor) {
    const last = asElement(cursor.lastChild);
    if (!last) {
      return;
    }
    if (last.tagName === "A") {
      return last;
    } else if (last.tagName === "SPAN" || last.tagName === "H6") {
      return this.findPrev(last);
    } else if (last.tagName === "DIV") {
      return this.findLast(last);
    }
  }
  /** Moves the focus down one row. */
  onDown() {
    const cursor = this.getCursor();
    if (cursor) {
      this.focusOnNextFrame(this.findNext(cursor));
    } else {
      this.focusOnNextFrame(this.findByTag("a"));
    }
  }
  /** Moves the focus up one row. */
  onUp() {
    const cursor = this.getCursor();
    if (cursor) {
      this.focusOnNextFrame(this.findPrev(cursor));
    } else {
      this.focusOnNextFrame(this.findLastByTag("a"));
    }
  }
  /** Moves the focus down one row and renders it. */
  onSuperShiftDown() {
    const cursor = this.getCursor();
    this.previewOnNextFrame(
      cursor ? this.findNext(cursor) : this.findByTag("a")
    );
  }
  /** Moves the focus up one row and renders it. */
  onSuperShiftUp() {
    const cursor = this.getCursor();
    this.previewOnNextFrame(
      cursor ? this.findPrev(cursor) : this.findLastByTag("a")
    );
  }
  /** Moves the focus out to the row the current sub-list hangs off. */
  onLeft() {
    const cursor = this.getCursor();
    if (cursor && !cursor.classList.contains(ListFold.activeClass) && cursor.parentNode !== this.el) {
      const prev = asElement(asElement(cursor.parentNode)?.previousSibling ?? null);
      if (prev && prev.classList.contains(ListFold.targetClass)) {
        this.focusOnNextFrame(prev);
      }
    }
  }
  /** Follows the focused row. */
  onEnter() {
    const cursor = this.getCursor();
    if (cursor) {
      $.click(cursor);
    }
  }
  /** Opens the focused row outside the app. */
  onSuperEnter() {
    const cursor = this.getCursor();
    if (cursor) {
      $.popup(
        /** @type {HTMLAnchorElement} */
        cursor
      );
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.which !== 1 || event.metaKey || event.ctrlKey) {
      return;
    }
    const target = $.eventTarget(event);
    if (target.tagName === "A") {
      this.focus(target, { silent: true });
    }
  }
};

// assets/javascripts/views/list/list_fold.js
var ListFold = class extends View {
  static targetClass = "_list-dir";
  static handleClass = "_list-arrow";
  static activeClass = "open";
  static events = { click: "onClick" };
  static shortcuts = {
    left: "onLeft",
    right: "onRight"
  };
  /** @param {HTMLElement} el The row to expand. */
  open(el) {
    if (el && !el.classList.contains(this.statics().activeClass)) {
      el.classList.add(this.statics().activeClass);
      $.trigger(el, "open");
    }
  }
  /** @param {HTMLElement} el The row to collapse. */
  close(el) {
    if (el && el.classList.contains(this.statics().activeClass)) {
      el.classList.remove(this.statics().activeClass);
      $.trigger(el, "close");
    }
  }
  /** @param {HTMLElement} el */
  toggle(el) {
    if (el.classList.contains(this.statics().activeClass)) {
      this.close(el);
    } else {
      this.open(el);
    }
  }
  /** Collapses every expanded row. */
  reset() {
    let el;
    while (el = this.findByClass(this.statics().activeClass)) {
      this.close(el);
    }
  }
  /** @returns {HTMLElement | undefined} The focused row, or the selected one. */
  getCursor() {
    return this.findByClass(ListFocus.activeClass) || this.findByClass(ListSelect.activeClass);
  }
  /** Collapses the row under the cursor. */
  onLeft() {
    const cursor = this.getCursor();
    if (cursor?.classList?.contains(this.statics().activeClass)) {
      this.close(cursor);
    }
  }
  /** Expands the row under the cursor. */
  onRight() {
    const cursor = this.getCursor();
    if (cursor != null ? cursor.classList.contains(this.statics().targetClass) : void 0) {
      this.open(cursor);
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.which !== 1 || event.metaKey || event.ctrlKey) {
      return;
    }
    if (!event.pageY) {
      return;
    }
    let el = $.eventTarget(event);
    if (el.parentElement?.tagName.toUpperCase() === "SVG") {
      el = el.parentElement;
    }
    if (el.classList.contains(this.statics().handleClass)) {
      $.stopEvent(event);
      this.toggle(el.parentElement);
    } else if (el.classList.contains(this.statics().targetClass)) {
      if (el.hasAttribute("href")) {
        if (el.classList.contains(this.statics().activeClass)) {
          if (el.classList.contains(ListSelect.activeClass)) {
            this.close(el);
          }
        } else {
          this.open(el);
        }
      } else {
        this.toggle(el);
      }
    }
  }
};

// assets/javascripts/views/layout/mobile.js
var Mobile = class extends View {
  static className = "_mobile";
  static elements = {
    body: "body",
    content: "._container",
    sidebar: "._sidebar",
    docPicker: "._settings ._sidebar"
  };
  static shortcuts = { escape: "onEscape" };
  static routes = { after: "afterRoute" };
  /**
   * @returns {boolean} Whether to use the phone layout. The user agent is
   *   consulted as well as the viewport, because some devices report a
   *   desktop-sized width. `override-mobile-detect` settles it either way;
   *   it is set by hand, and was a cookie before the settings moved.
   */
  static detect() {
    const override = settingsStore.get("override-mobile-detect");
    if (override != null) {
      return override !== 0 && override !== "false";
    }
    try {
      return window.matchMedia("(max-width: 480px)").matches || window.matchMedia("(max-width: 767px)").matches || window.matchMedia("(max-height: 767px) and (max-width: 1024px)").matches || // Need to sniff the user agent because some Android and Windows Phone devices don't take
      // resolution (dpi) into account when reporting device width/height.
      navigator.userAgent.includes("Android") && navigator.userAgent.includes("Mobile") || navigator.userAgent.includes("IEMobile");
    } catch (error2) {
      return false;
    }
  }
  /** @returns {boolean} Whether the app is running inside an Android webview. */
  static detectAndroidWebview() {
    try {
      return /(Android).*( Version\/.\.. ).*(Chrome)/.test(navigator.userAgent);
    } catch (error2) {
      return false;
    }
  }
  /** Binds to the document element, which carries the layout classes. */
  constructor() {
    super(document.documentElement);
  }
  /** @inheritdoc */
  init() {
    $.on($("._search"), "touchend", () => this.onTapSearch());
    this.toggleSidebar = $("button[data-toggle-sidebar]");
    this.toggleSidebar.removeAttribute("hidden");
    $.on(this.toggleSidebar, "click", () => this.onClickToggleSidebar());
    this.back = $("button[data-back]");
    this.back.removeAttribute("hidden");
    $.on(this.back, "click", () => this.onClickBack());
    this.forward = $("button[data-forward]");
    this.forward.removeAttribute("hidden");
    $.on(this.forward, "click", () => this.onClickForward());
    this.docPickerTab = $('button[data-tab="doc-picker"]');
    this.docPickerTab.removeAttribute("hidden");
    $.on(
      this.docPickerTab,
      "click",
      (event) => this.onClickDocPickerTab(event)
    );
    this.settingsTab = $('button[data-tab="settings"]');
    this.settingsTab.removeAttribute("hidden");
    $.on(this.settingsTab, "click", (event) => this.onClickSettingsTab(event));
    app.document.sidebar.search.on("searching", () => this.showSidebar());
    this.activate();
  }
  /** Brings the sidebar into view. */
  showSidebar() {
    if (this.isSidebarShown()) {
      window.scrollTo(0, 0);
      return;
    }
    this.contentTop = window.scrollY;
    this.content.style.display = "none";
    this.sidebar.style.display = "block";
    const selection = this.findByClass(ListSelect.activeClass);
    if (selection) {
      const scrollContainer = window.scrollY === this.body.scrollTop ? this.body : document.documentElement;
      $.scrollTo(selection, scrollContainer, "center");
    } else {
      window.scrollTo(
        0,
        this.findByClass(ListFold.activeClass) && this.sidebarTop || 0
      );
    }
  }
  /** Puts the content back in view. */
  hideSidebar() {
    if (!this.isSidebarShown()) {
      return;
    }
    this.sidebarTop = window.scrollY;
    this.sidebar.style.display = "none";
    this.content.style.display = "block";
    window.scrollTo(0, this.contentTop || 0);
  }
  /** @returns {boolean} */
  isSidebarShown() {
    return this.sidebar.style.display !== "none";
  }
  /** Goes back, or up to the doc's index. */
  onClickBack() {
    return history2.back();
  }
  /** Goes forward. */
  onClickForward() {
    return history2.forward();
  }
  /** Swaps between the sidebar and the content. */
  onClickToggleSidebar() {
    if (this.isSidebarShown()) {
      this.hideSidebar();
    } else {
      this.showSidebar();
    }
  }
  /** @param {ViewMouseEvent} event */
  onClickDocPickerTab(event) {
    $.stopEvent(event);
    this.showDocPicker();
  }
  /** @param {ViewMouseEvent} event */
  onClickSettingsTab(event) {
    $.stopEvent(event);
    this.showSettings();
  }
  /** Switches the preferences panel to the doc picker. */
  showDocPicker() {
    window.scrollTo(0, 0);
    this.docPickerTab.classList.add("active");
    this.settingsTab.classList.remove("active");
    this.docPicker.style.display = "block";
    this.content.style.display = "none";
  }
  /** Switches the preferences panel to the settings. */
  showSettings() {
    window.scrollTo(0, 0);
    this.docPickerTab.classList.remove("active");
    this.settingsTab.classList.add("active");
    this.docPicker.style.display = "none";
    this.content.style.display = "block";
  }
  /** Reveals the sidebar when the search field is tapped. */
  onTapSearch() {
    return window.scrollTo(0, 0);
  }
  /** Leaves the sidebar. */
  onEscape() {
    return this.hideSidebar();
  }
  /** @param {string} route */
  afterRoute(route) {
    this.hideSidebar();
    if (route === "settings") {
      this.showDocPicker();
    } else {
      this.content.style.display = "block";
    }
    if (page.canGoBack()) {
      this.back.removeAttribute("disabled");
    } else {
      this.back.setAttribute("disabled", "disabled");
    }
    if (page.canGoForward()) {
      this.forward.removeAttribute("disabled");
    } else {
      this.forward.setAttribute("disabled", "disabled");
    }
  }
};

// assets/javascripts/views/layout/path.js
var Path = class extends View {
  static className = "_path";
  static attributes = { role: "complementary" };
  static events = { click: "onClick" };
  static routes = { after: "afterRoute" };
  /** @param {...unknown} args The doc, then optionally the type and the entry. */
  render(...args) {
    this.html(this.tmpl("path", ...args));
    this.show();
  }
  /** Puts the breadcrumb above the content, if it isn't there already. */
  show() {
    if (!this.el.parentNode) {
      this.prependTo(app.el);
    }
  }
  /** Takes it off the page. */
  hide() {
    if (this.el.parentNode) {
      $.remove(this.el);
    }
  }
  /**
   * Notes that the next route came from the breadcrumb, so that the sidebar
   * can be reset to match.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    const link = $.closestLink(event.target, this.el);
    if (link) {
      this.clicked = true;
    }
  }
  /**
   * @param {string} route
   * @param {Context} context
   */
  afterRoute(route, context) {
    if (context.type) {
      this.render(context.doc, context.type);
    } else if (context.entry) {
      if (context.entry.isIndex()) {
        this.render(context.doc);
      } else {
        this.render(context.doc, context.entry.getType(), context.entry);
      }
    } else {
      this.hide();
    }
    if (this.clicked) {
      this.clicked = null;
      app.document.sidebar.reset();
    }
  }
};

// assets/javascripts/views/layout/resizer.js
var Resizer = class _Resizer extends View {
  static className = "_resizer";
  static events = {
    dragstart: "onDragStart",
    dragend: "onDragEnd"
  };
  static MIN = 260;
  static MAX = 600;
  /** @returns {boolean} Whether the browser supports dragging and isn't a phone. */
  static isSupported() {
    return "ondragstart" in document.createElement("div") && !app.isMobile();
  }
  /** @inheritdoc */
  init() {
    this.el.setAttribute("draggable", "true");
    this.appendTo($("._app"));
  }
  /**
   * @param {number} value The sidebar's new width, as a page coordinate.
   *   Clamped between `MIN` and `MAX`.
   * @param {boolean} save Whether to remember the width.
   */
  resize(value2, save) {
    value2 -= app.el.offsetLeft;
    if (!(value2 > 0)) {
      return;
    }
    value2 = Math.min(Math.max(Math.round(value2), _Resizer.MIN), _Resizer.MAX);
    const newSize = `${value2}px`;
    document.documentElement.style.setProperty("--sidebarWidth", newSize);
    if (save) {
      app.settings.setSize(value2);
    }
  }
  /** @param {DragEvent} event */
  onDragStart(event) {
    event.dataTransfer.effectAllowed = "link";
    event.dataTransfer.setData("Text", "");
    this.onDrag = this.onDrag.bind(this);
    $.on(window, "dragover", this.onDrag);
  }
  /** @param {DragEvent} event */
  onDrag(event) {
    const value2 = event.pageX;
    if (!(value2 > 0)) {
      return;
    }
    this.lastDragValue = value2;
    if (this.rafPending) {
      return;
    }
    this.rafPending = requestAnimationFrame(() => {
      this.rafPending = null;
      this.resize(this.lastDragValue, false);
    });
  }
  /** @param {DragEvent} event */
  onDragEnd(event) {
    if (this.rafPending) {
      cancelAnimationFrame(this.rafPending);
      this.rafPending = null;
    }
    $.off(window, "dragover", this.onDrag);
    let value2 = event.pageX || event.screenX - window.screenX;
    if (this.lastDragValue && !(this.lastDragValue - 5 < value2 && value2 < this.lastDragValue + 5)) {
      value2 = this.lastDragValue;
    }
    this.resize(value2, true);
  }
};

// assets/javascripts/views/sidebar/doc_picker.js
var DocPicker = class extends View {
  static className = "_list _list-picker";
  static events = {
    change: "onChange",
    input: "onInput",
    keydown: "onKeydown",
    mousedown: "onMouseDown",
    mouseup: "onMouseUp"
  };
  /** @inheritdoc */
  init() {
    this.addSubview(this.listFold = new ListFold(this.el));
  }
  /** Also renders the list and starts tracking the focus. */
  activate() {
    if (super.activate()) {
      this.render();
      this.onDOMFocus = this.onDOMFocus.bind(this);
      $.on(this.el, "focus", this.onDOMFocus, true);
    }
  }
  /** Also empties the list and stops tracking the focus. */
  deactivate() {
    if (super.deactivate()) {
      this.empty();
      $.off(this.el, "focus", this.onDOMFocus, true);
      this.focusEl = null;
    }
  }
  /** Rebuilds the list and puts the focus on the first checkbox. */
  render() {
    let doc;
    let html = this.tmpl("docPickerHeader");
    let docs = app.docs.all().concat(...app.disabledDocs.all() || []);
    while (doc = docs.shift()) {
      if (doc.version != null) {
        var versions;
        [docs, versions] = this.extractVersions(docs, doc);
        html += this.tmpl(
          "sidebarVersionedDoc",
          doc,
          this.renderVersions(versions),
          { open: app.docs.contains(doc) }
        );
      } else {
        html += this.tmpl("sidebarLabel", doc, {
          checked: app.docs.contains(doc)
        });
      }
    }
    this.html(html + this.tmpl("docPickerNote"));
    this.updateAllCheckbox();
    requestAnimationFrame(() => this.findByClass("_list-checkbox")?.focus());
  }
  /**
   * @param {Doc[]} docs Every version of one doc.
   * @returns {string}
   */
  renderVersions(docs) {
    let html = "";
    for (var doc of docs) {
      html += this.tmpl("sidebarLabel", doc, {
        checked: app.docs.contains(doc)
      });
    }
    return html;
  }
  /**
   * Pulls the other versions of a doc out of the list, so that they can be
   * grouped under it.
   *
   * @param {Doc[]} originalDocs The docs still to be rendered.
   * @param {Doc} version The doc whose siblings to collect.
   * @returns {[Doc[], Doc[]]} What is left to render, and the versions found.
   */
  extractVersions(originalDocs, version) {
    const docs = [];
    const versions = [version];
    for (var doc of originalDocs) {
      (doc.name === version.name ? versions : docs).push(doc);
    }
    return [docs, versions];
  }
  /** Also collapses every expanded doc. */
  empty() {
    this.resetClass();
    super.empty();
  }
  /** @returns {HTMLInputElement[]} The checkbox of every doc. */
  getCheckboxes() {
    return [
      .../** @type {HTMLCollectionOf<HTMLInputElement>} */
      this.findAllByClass("_list-checkbox")
    ];
  }
  /** @returns {HTMLInputElement[]} The checkbox of every doc the filter shows. */
  getShownCheckboxes() {
    return this.getCheckboxes().filter(
      (input) => !input.closest("[hidden]")
    );
  }
  /**
   * Hides the docs whose name doesn't contain the query.
   *
   * @param {string} query
   */
  filter(query2) {
    query2 = query2.trim().toLowerCase();
    for (
      const el of
      /** @type {HTMLElement[]} */
      [...this.el.children]
    ) {
      if (el.tagName === "LABEL" || el.classList.contains("_list-rdir")) {
        el.hidden = !el.textContent.toLowerCase().includes(query2);
      } else if (el.classList.contains("_list-sub")) {
        el.hidden = /** @type {HTMLElement} */
        el.previousElementSibling.hidden;
      }
    }
    this.updateAllCheckbox();
  }
  /** @returns {string[]} The slugs the user has ticked. */
  getSelectedDocs() {
    return this.getCheckboxes().filter((input) => input.checked).map((input) => input.name);
  }
  /**
   * Ticks the header checkbox when every doc shown is, and half-ticks it when
   * some are.
   */
  updateAllCheckbox() {
    const all = (
      /** @type {HTMLInputElement} */
      this.findByClass("_list-picker-all")
    );
    const shown = this.getShownCheckboxes();
    const checked = shown.filter((input) => input.checked);
    all.checked = shown.length > 0 && checked.length === shown.length;
    all.indeterminate = !all.checked && checked.length > 0;
  }
  /** @param {ViewInputEvent} event */
  onChange(event) {
    const input = event.target;
    if (input.classList.contains("_list-picker-filter")) {
      event.stopPropagation();
    } else if (input.classList.contains("_list-picker-all")) {
      for (const checkbox of this.getShownCheckboxes()) {
        checkbox.checked = input.checked;
      }
    } else {
      this.updateAllCheckbox();
    }
  }
  /** @param {ViewInputEvent} event */
  onInput(event) {
    if (event.target.classList.contains("_list-picker-filter")) {
      this.filter(event.target.value);
    }
  }
  /**
   * Keeps Enter in the filter from saving the preferences.
   *
   * @param {ViewKeyboardEvent} event
   */
  onKeydown(event) {
    if (event.key === "Enter" && event.target.classList.contains("_list-picker-filter")) {
      $.stopEvent(event);
    }
  }
  /** Notes that the pointer is driving, so the focus isn't stolen. */
  onMouseDown() {
    this.mouseDown = Date.now();
  }
  /** Clears the flag set by `onMouseDown`. */
  onMouseUp() {
    this.mouseUp = Date.now();
  }
  /** @param {ViewEvent} event */
  onDOMFocus(event) {
    const { target } = event;
    if (target.tagName === "INPUT") {
      if ((!this.mouseDown || !(Date.now() < this.mouseDown + 100)) && (!this.mouseUp || !(Date.now() < this.mouseUp + 100))) {
        $.scrollTo(target.parentElement, null, "continuous");
      }
    } else if (target.classList.contains(ListFold.targetClass)) {
      target.blur();
      if (!this.mouseDown || !(Date.now() < this.mouseDown + 100)) {
        if (this.focusEl === $("input", target.nextElementSibling)) {
          if (target.classList.contains(ListFold.activeClass)) {
            this.listFold.close(target);
          }
          let prev = target.previousElementSibling;
          while (prev.tagName !== "LABEL" && !prev.classList.contains(ListFold.targetClass)) {
            prev = prev.previousElementSibling;
          }
          if (prev.classList.contains(ListFold.activeClass)) {
            prev = $.makeArray($$("input", prev.nextElementSibling)).pop();
          }
          this.delay(() => (
            /** @type {HTMLElement} */
            prev.focus()
          ));
        } else {
          if (!target.classList.contains(ListFold.activeClass)) {
            this.listFold.open(target);
          }
          this.delay(() => $("input", target.nextElementSibling).focus());
        }
      }
    }
    this.focusEl = target;
  }
};

// assets/javascripts/views/layout/settings.js
var SettingsView = class _SettingsView extends View {
  static SIDEBAR_HIDDEN_LAYOUT = "_sidebar-hidden";
  static el = "._settings";
  static elements = {
    sidebar: "._sidebar",
    saveBtn: 'button[type="submit"]',
    backBtn: "button[data-back]"
  };
  static events = {
    import: "onImport",
    change: "onChange",
    submit: "onSubmit",
    click: "onClick"
  };
  static shortcuts = { enter: "onEnter" };
  /** @inheritdoc */
  init() {
    this.addSubview(this.docPicker = new DocPicker());
  }
  /** Also renders the panel and forces the sidebar to show. */
  activate() {
    if (super.activate()) {
      this.render();
      document.body.classList.remove(_SettingsView.SIDEBAR_HIDDEN_LAYOUT);
    }
  }
  /** Also puts the sidebar back the way the user had it. */
  deactivate() {
    if (super.deactivate()) {
      this.resetClass();
      this.docPicker.detach();
      if (app.settings.hasLayout(_SettingsView.SIDEBAR_HIDDEN_LAYOUT)) {
        document.body.classList.add(_SettingsView.SIDEBAR_HIDDEN_LAYOUT);
      }
    }
  }
  /** Puts the doc picker in the sidebar and slides the panel in. */
  render() {
    this.docPicker.appendTo(this.sidebar);
    this.refreshElements();
    this.addClass("_in");
  }
  /**
   * Applies the chosen docs and reloads. Does nothing while a save is
   * already running.
   *
   * @param {{ import?: boolean }} [options] Pass `import` when the docs were
   *   just replaced by an import, so the picker isn't read back.
   */
  save(options) {
    if (options == null) {
      options = {};
    }
    if (!this.saving) {
      let docs;
      this.saving = true;
      if (options.import) {
        docs = app.settings.getDocs();
      } else {
        docs = this.docPicker.getSelectedDocs();
        app.settings.setDocs(docs);
      }
      this.saveBtn.textContent = "Saving…";
      const disabledDocs = new Docs(
        (() => {
          const result = [];
          for (var doc of app.docs.all()) {
            if (!docs.includes(doc.slug)) {
              result.push(doc);
            }
          }
          return result;
        })()
      );
      disabledDocs.uninstall(() => {
        app.db.migrate();
        return app.reload();
      });
    }
  }
  /** Marks the panel as having unsaved changes. */
  onChange() {
    this.addClass("_dirty");
  }
  /** Saves on Enter. */
  onEnter() {
    this.save();
  }
  /** @param {ViewEvent} event */
  onSubmit(event) {
    event.preventDefault();
    this.save();
  }
  /** Saves after the preferences were replaced by an import. */
  onImport() {
    this.addClass("_dirty");
    this.save({ import: true });
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.which !== 1) {
      return;
    }
    if (event.target === this.backBtn) {
      $.stopEvent(event);
      app.router.show("/");
    }
  }
};

// assets/javascripts/views/search/search_scope.js
var SearchScope = class _SearchScope extends View {
  static SEARCH_PARAM = config.search_param;
  static elements = {
    input: "._search-input",
    tag: "._search-tag"
  };
  static events = {
    click: "onClick",
    keydown: "onKeydown",
    textInput: "onTextInput"
  };
  static routes = { after: "afterRoute" };
  static HASH_RGX = new RegExp(`^#${_SearchScope.SEARCH_PARAM}=(.+?) .`);
  /** @inheritdoc */
  init() {
    this.placeholder = this.input.getAttribute("placeholder");
    this.searcher = new SynchronousSearcher({
      fuzzy_min_length: 2,
      max_results: 1
    });
    this.searcher.on(
      "results",
      (results) => this.onResults(
        /** @type {Doc[]} */
        results
      )
    );
  }
  /** @returns {Doc | App} The doc the search is scoped to, or the app when it isn't scoped. */
  getScope() {
    return this.doc || app;
  }
  /** @returns {boolean} Whether the search is scoped to a doc. */
  isActive() {
    return !!this.doc;
  }
  /** @returns {string | undefined} The scoped doc's name. */
  name() {
    return this.doc?.name;
  }
  /**
   * Scopes to the doc `value` names, if it names one.
   *
   * @param {string} value
   * @param {boolean} [searchDisabled] Also match docs that aren't enabled,
   *   which then redirect rather than scope.
   */
  search(value2, searchDisabled) {
    if (searchDisabled == null) {
      searchDisabled = false;
    }
    if (this.doc) {
      return;
    }
    this.searcher.find(app.docs.all(), "text", value2);
    if (!this.doc && searchDisabled) {
      this.searcher.find(app.disabledDocs.all(), "text", value2);
    }
  }
  /** @returns {string} The whole query in the URL hash, or an empty string. */
  static fullQuery() {
    try {
      return $.urlDecodeFragment(location2.hash).replace(/^#q=/, "");
    } catch (error2) {
      return "";
    }
  }
  /** Applies the scope encoded in the URL hash, if there is one. */
  searchUrl() {
    if (isPhrasedAsQuestion(_SearchScope.fullQuery())) {
      return;
    }
    const value2 = this.extractHashValue();
    if (value2) {
      this.search(value2, true);
    }
  }
  /** @param {Doc[]} results */
  onResults(results) {
    const doc = results[0];
    if (!doc) {
      return;
    }
    if (app.docs.contains(doc)) {
      this.selectDoc(doc);
    } else {
      this.redirectToDoc(doc);
    }
  }
  /**
   * Scopes to the doc and shows its tag.
   *
   * @param {Doc} doc
   */
  selectDoc(doc) {
    const previousDoc = this.doc;
    if (doc === previousDoc) {
      return;
    }
    this.doc = doc;
    this.tag.textContent = doc.fullName;
    this.tag.style.display = "block";
    this.input.removeAttribute("placeholder");
    this.input.value = this.input.value.slice(this.input.selectionStart);
    this.input.style.paddingLeft = this.tag.offsetWidth + 10 + "px";
    $.trigger(this.input, "input");
    this.trigger("change", this.doc, previousDoc);
  }
  /**
   * Navigates to a doc that isn't enabled, keeping the rest of the query.
   *
   * @param {Doc} doc
   */
  redirectToDoc(doc) {
    const { hash } = location2;
    app.router.replaceHash("");
    location2.assign(doc.fullPath() + hash);
  }
  /** Drops the scope and restores the field. */
  reset() {
    if (!this.doc) {
      return;
    }
    const previousDoc = this.doc;
    this.doc = null;
    this.tag.textContent = "";
    this.tag.style.display = "none";
    this.input.setAttribute("placeholder", this.placeholder);
    this.input.style.paddingLeft = "";
    this.trigger("change", null, previousDoc);
  }
  /**
   * Tries to scope to whatever has been typed so far.
   *
   * @param {ViewEvent} event
   */
  doScopeSearch(event) {
    if (event.type !== "keydown" || /** @type {any} */
    event.key === " ") {
      if (awaitsMoreWords(this.input.value)) {
        return;
      }
    }
    this.search(this.input.value.slice(0, this.input.selectionStart));
    if (this.doc) {
      $.stopEvent(event);
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.target === this.tag) {
      this.reset();
      $.stopEvent(event);
    }
  }
  /** @param {ViewKeyboardEvent} event */
  onKeydown(event) {
    if (event.key === "Backspace") {
      if (this.doc && this.input.selectionEnd === 0) {
        this.reset();
        $.stopEvent(event);
      }
    } else if (!this.doc && this.input.value && !$.isChromeForAndroid()) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
        return;
      }
      if (event.key === "Tab" || event.key === " " && app.isMobile()) {
        this.doScopeSearch(event);
      }
    }
  }
  /**
   * Chrome for Android doesn't report space in `keydown`, so the scope is
   * applied from the text input event there instead.
   *
   * @param {ViewEvent & { data?: string }} event
   */
  onTextInput(event) {
    if (!$.isChromeForAndroid()) {
      return;
    }
    if (!this.doc && this.input.value && event.data === " ") {
      this.doScopeSearch(event);
    }
  }
  /** @returns {string | undefined} The scope in the URL hash, which is removed from it. */
  extractHashValue() {
    const value2 = this.getHashValue();
    if (value2) {
      const newHash = $.urlDecodeFragment(location2.hash).replace(
        `#${_SearchScope.SEARCH_PARAM}=${value2} `,
        `#${_SearchScope.SEARCH_PARAM}=`
      );
      app.router.replaceHash(newHash);
      return value2;
    }
  }
  /** @returns {string | undefined} The scope in the URL hash, left in place. */
  getHashValue() {
    try {
      return _SearchScope.HASH_RGX.exec($.urlDecodeFragment(location2.hash))?.[1];
    } catch (error2) {
    }
  }
  /**
   * @param {string} name
   * @param {Context} context
   */
  afterRoute(name, context) {
    if (!app.isSingleDoc() && context.init && context.doc) {
      this.selectDoc(context.doc);
    }
  }
};

// assets/javascripts/views/search/search.js
var Search = class _Search extends View {
  static SEARCH_PARAM = config.search_param;
  static el = "._search";
  static activeClass = "_search-active";
  static elements = {
    input: "._search-input",
    resetLink: "._search-clear"
  };
  static events = {
    input: "onInput",
    click: "onClick",
    submit: "onSubmit"
  };
  static shortcuts = {
    typing: "focus",
    altG: "google",
    altS: "stackoverflow",
    altD: "duckduckgo"
  };
  static routes = { after: "afterRoute" };
  static HASH_RGX = new RegExp(`^#${_Search.SEARCH_PARAM}=(.*)`);
  /** @inheritdoc */
  init() {
    this.addSubview(this.scope = new SearchScope(this.el));
    this.searcher = new Searcher();
    this.searcher.on("results", (results) => this.onResults(
      /** @type {Entry[]} */
      results
    )).on("end", () => this.onEnd());
    this.scope.on("change", () => this.onScopeChange());
    app.on("ready", () => this.onReady());
    $.on(window, "hashchange", () => this.searchUrl());
    $.on(window, "focus", (event) => this.onWindowFocus(event));
  }
  /** Puts the cursor in the field, unless the user turned autofocus off. */
  focus() {
    if (document.activeElement === this.input) {
      return;
    }
    if (app.settings.get("noAutofocus")) {
      return;
    }
    this.input.focus();
  }
  /** Focuses the field on load, except on phones and when another field has it. */
  autoFocus() {
    if (app.isMobile() || $.isAndroid() || $.isIOS()) {
      return;
    }
    if (document.activeElement?.tagName === "INPUT") {
      return;
    }
    if (app.settings.get("noAutofocus")) {
      return;
    }
    this.input.focus();
  }
  /** @param {Event} event */
  onWindowFocus(event) {
    if (event.target === window) {
      return this.autoFocus();
    }
  }
  /** @returns {Doc | undefined} The doc the search is scoped to. */
  getScopeDoc() {
    if (this.scope.isActive()) {
      return (
        /** @type {Doc} */
        this.scope.getScope()
      );
    }
  }
  /**
   * Empties the field.
   *
   * @param {boolean} [force] Also drop the scope, even with a query still typed.
   */
  reset(force) {
    if (force || !this.input.value) {
      this.scope.reset();
    }
    this.el.reset();
    this.onInput();
    this.autoFocus();
  }
  /** Runs the query from the URL once the docs have loaded. */
  onReady() {
    this.value = "";
    this.delay(this.onInput);
  }
  /** Runs the search for whatever is now in the field. */
  onInput() {
    if (this.value == null || // ignore events pre-"ready"
    this.value === this.input.value) {
      return;
    }
    this.value = this.input.value;
    if (this.value.length) {
      this.search();
    } else {
      this.clear();
    }
  }
  /**
   * @param {boolean} [url] Whether the query came from the URL hash, in which
   *   case the first result is opened rather than just focused.
   */
  search(url) {
    if (url == null) {
      url = false;
    }
    this.addClass(this.statics().activeClass);
    this.trigger("searching");
    this.hasResults = null;
    this.flags = { urlSearch: url, initialResults: true };
    const doc = this.getScopeDoc();
    this.answers = !doc || doc === learn.doc || isQuestion(this.value) ? learn.ask(this.value) : [];
    this.searcher.find(this.scope.getScope().entries.all(), "text", this.value);
  }
  /** Runs the query in the URL hash. */
  searchUrl() {
    if (location2.pathname === "/") {
      this.scope.searchUrl();
    } else if (!app.router.isIndex()) {
      return;
    }
    const value2 = this.extractHashValue();
    if (!value2) {
      return;
    }
    this.input.value = this.value = value2;
    this.input.setSelectionRange(value2.length, value2.length);
    this.search(true);
    return true;
  }
  /** Empties the results and tells the sidebar the search is over. */
  clear() {
    this.removeClass(this.statics().activeClass);
    this.trigger("clear");
  }
  /**
   * Hands the query to a search engine, in a new tab.
   *
   * @param {string} url The engine's search URL, with the query appended.
   */
  externalSearch(url) {
    let value2 = this.value;
    if (value2) {
      if (this.scope.name()) {
        value2 = `${this.scope.name()} ${value2}`;
      }
      $.popup(`${url}${encodeURIComponent(value2)}`);
      this.reset();
    }
  }
  /** Searches Google. */
  google() {
    this.externalSearch("https://www.google.com/search?q=");
  }
  /** Searches Stack Overflow. */
  stackoverflow() {
    this.externalSearch("https://stackoverflow.com/search?q=");
  }
  /** Searches DuckDuckGo. */
  duckduckgo() {
    this.externalSearch("https://duckduckgo.com/?t=charandocs&q=");
  }
  /** @param {unknown[]} results One batch of matches. */
  onResults(results) {
    if (this.flags.initialResults) {
      results = this.withAnswers(
        /** @type {Entry[]} */
        results
      );
    } else {
      results = results.filter((entry) => !this.answers.includes(
        /** @type {Entry} */
        entry
      ));
    }
    if (results.length) {
      this.hasResults = true;
    }
    this.trigger("results", results, this.flags);
    this.flags.initialResults = false;
  }
  /**
   * Places the Learn pages that answer the query among the first matches.
   *
   * A question gets its answers first. A word gets them right after the entry
   * of that exact name, and something spelled like code (`list.sort`) after
   * the first few matches, because then the API is what was asked for. The
   * same goes for any name while Reference Mode is on.
   *
   * @param {Entry[]} results
   * @returns {Entry[]}
   */
  withAnswers(results) {
    if (!this.answers.length) {
      return results;
    }
    const others = results.filter((entry) => !this.answers.includes(entry));
    if (isQuestion(this.value)) {
      return [...this.answers, ...others];
    }
    let position = 8;
    if (learn.isPreferred() && !/[.:()_#$]/.test(this.value)) {
      const name = Searcher.normalizeQuery(this.value);
      position = others.findIndex((entry) => ![].concat(entry.text).includes(name));
      position = position < 0 ? others.length : position;
    }
    return [...others.slice(0, position), ...this.answers, ...others.slice(position)];
  }
  /** Reports that the search finished with nothing, if it did. */
  onEnd() {
    if (!this.hasResults) {
      this.trigger("noresults");
    }
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.target === this.resetLink) {
      $.stopEvent(event);
      this.reset();
    }
  }
  /** @param {ViewEvent} event */
  onSubmit(event) {
    $.stopEvent(event);
  }
  /** Re-runs the search against the new scope. */
  onScopeChange() {
    this.value = "";
    this.onInput();
  }
  /**
   * @param {string} name
   * @param {Context} context
   */
  afterRoute(name, context) {
    if (app.shortcuts.eventInProgress?.name === "escape") {
      return;
    }
    if (!context.init && app.router.isIndex()) {
      this.reset(true);
    }
    if (name === "entry" && this.value) {
      notebook.search(this.value);
    }
    if (context.hash) {
      this.delay(this.searchUrl);
    }
    requestAnimationFrame(() => this.autoFocus());
  }
  /** @returns {string | undefined} The query in the URL hash, which is removed from it. */
  extractHashValue() {
    const value2 = this.getHashValue();
    if (value2 != null) {
      app.router.replaceHash();
      return value2;
    }
  }
  /** @returns {string | undefined} The query in the URL hash, left in place. */
  getHashValue() {
    try {
      return _Search.HASH_RGX.exec($.urlDecodeFragment(location2.hash))?.[1];
    } catch (error2) {
    }
  }
};

// assets/javascripts/views/list/paginated_list.js
var PaginatedList = class _PaginatedList extends View {
  /** @returns {number} */
  static get PER_PAGE() {
    return Number(app.settings.get("listPageSize")) || Infinity;
  }
  /** @param {unknown[]} data Every row, rendered a page at a time. */
  constructor(data) {
    super();
    this.data = data;
    this.statics().events = this.statics().events || {};
    if (this.statics().events.click == null) {
      this.statics().events.click = "onClick";
    }
  }
  /** Renders the first page, or the whole list when it fits on one. */
  renderPaginated() {
    this.page = 0;
    if (this.totalPages() > 1) {
      this.paginateNext();
    } else {
      this.html(this.renderAll());
    }
  }
  // render: (dataSlice) -> implemented by subclass
  /** @returns {string} Every row. */
  renderAll() {
    return this.render(this.data);
  }
  /**
   * @param {number} page One-based.
   * @returns {string}
   */
  renderPage(page2) {
    return this.render(
      this.data.slice(
        (page2 - 1) * _PaginatedList.PER_PAGE,
        page2 * _PaginatedList.PER_PAGE
      )
    );
  }
  /**
   * @param {number} count How many rows the link would add.
   * @returns {string}
   */
  renderPageLink(count) {
    return this.tmpl("sidebarPageLink", count);
  }
  /**
   * @param {number} page
   * @returns {string} The link that prepends the page before `page`.
   */
  renderPrevLink(page2) {
    return this.renderPageLink((page2 - 1) * _PaginatedList.PER_PAGE);
  }
  /**
   * @param {number} page
   * @returns {string} The link that appends the page after `page`.
   */
  renderNextLink(page2) {
    return this.renderPageLink(
      this.data.length - page2 * _PaginatedList.PER_PAGE
    );
  }
  /** @returns {number} */
  totalPages() {
    return Math.ceil(this.data.length / _PaginatedList.PER_PAGE);
  }
  /**
   * Extends the list in the direction the link points, holding the scroll
   * position so that the rows under the pointer don't move.
   *
   * @param {HTMLElement} link
   */
  paginate(link) {
    $.lockScroll(
      /** @type {HTMLElement} */
      link.nextSibling || link.previousSibling,
      () => {
        $.batchUpdate(this.el, () => {
          if (link.nextSibling) {
            this.paginatePrev();
          } else {
            this.paginateNext();
          }
        });
      }
    );
  }
  /** Appends the page after the current one. */
  paginateNext() {
    if (this.el.lastChild) {
      this.remove(
        /** @type {HTMLElement} */
        this.el.lastChild
      );
    }
    if (this.page >= 2) {
      this.hideTopPage();
    }
    this.page++;
    this.append(this.renderPage(this.page));
    if (this.page < this.totalPages()) {
      this.append(this.renderNextLink(this.page));
    }
  }
  /** Prepends the page before the current one. */
  paginatePrev() {
    this.remove(
      /** @type {HTMLElement} */
      this.el.firstChild
    );
    this.hideBottomPage();
    this.page--;
    this.prepend(this.renderPage(this.page - 1));
    if (this.page >= 3) {
      this.prepend(this.renderPrevLink(this.page - 1));
    }
  }
  /**
   * Renders whichever page holds `object`.
   *
   * @param {unknown} object A row of `data`.
   */
  paginateTo(object) {
    const index2 = this.data.indexOf(object);
    if (index2 >= _PaginatedList.PER_PAGE) {
      for (let i2 = 0, end = Math.floor(index2 / _PaginatedList.PER_PAGE); i2 < end; i2++) {
        this.paginateNext();
      }
    }
  }
  /** Drops the page above the window, replacing it with a link. */
  hideTopPage() {
    const n = this.page <= 2 ? _PaginatedList.PER_PAGE : _PaginatedList.PER_PAGE + 1;
    for (let i2 = 0, end = n; i2 < end; i2++) {
      this.remove(
        /** @type {HTMLElement} */
        this.el.firstChild
      );
    }
    this.prepend(this.renderPrevLink(this.page));
  }
  /** Drops the page below the window, replacing it with a link. */
  hideBottomPage() {
    const n = this.page === this.totalPages() ? this.data.length % _PaginatedList.PER_PAGE || _PaginatedList.PER_PAGE : _PaginatedList.PER_PAGE + 1;
    for (let i2 = 0, end = n; i2 < end; i2++) {
      this.remove(
        /** @type {HTMLElement} */
        this.el.lastChild
      );
    }
    this.append(this.renderNextLink(this.page - 1));
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    const target = $.eventTarget(event);
    if (target.tagName === "SPAN") {
      $.stopEvent(event);
      this.paginate(target);
    }
  }
};

// assets/javascripts/views/sidebar/entry_list.js
var EntryList = class extends PaginatedList {
  static tagName = "div";
  static className = "_list _list-sub";
  /** @param {Entry[]} entries */
  constructor(entries) {
    super(entries);
    this.entries = entries;
    this.init0();
    this.refreshElements();
  }
  /** Called by the constructor once `data` is set. */
  init0() {
    this.renderPaginated();
    this.activate();
  }
  /**
   * @param {Entry[]} entries One page of entries.
   * @returns {string}
   */
  render(entries) {
    return this.tmpl("sidebarEntry", entries);
  }
};

// assets/javascripts/views/sidebar/type_list.js
var TypeList = class extends View {
  static tagName = "div";
  static className = "_list _list-sub";
  static events = {
    open: "onOpen",
    close: "onClose"
  };
  /** @param {Doc} doc */
  constructor(doc) {
    super();
    this.doc = doc;
    this.init0();
    this.refreshElements();
  }
  /** Called by the constructor once `doc` is set. */
  init0() {
    this.lists = {};
    this.render();
    this.activate();
  }
  /** Also activates the entry lists already built. */
  activate() {
    if (super.activate()) {
      for (var slug in this.lists) {
        var list = this.lists[slug];
        list.activate();
      }
    }
  }
  /** Also deactivates them. */
  deactivate() {
    if (super.deactivate()) {
      for (var slug in this.lists) {
        var list = this.lists[slug];
        list.deactivate();
      }
    }
  }
  /** @returns {unknown} */
  render() {
    let html = "";
    for (var group of this.doc.types.groups()) {
      html += this.tmpl("sidebarType", group);
    }
    return this.html(html);
  }
  /**
   * Builds the expanded type's entry list.
   *
   * @param {ViewEvent} event
   */
  onOpen(event) {
    $.stopEvent(event);
    const type = this.doc.types.findBy(
      "slug",
      event.target.getAttribute("data-slug")
    );
    if (type && !this.lists[type.slug]) {
      this.lists[type.slug] = new EntryList(type.entries());
      $.after(event.target, this.lists[type.slug].el);
    }
  }
  /**
   * Throws away the collapsed type's entry list.
   *
   * @param {ViewEvent} event
   */
  onClose(event) {
    $.stopEvent(event);
    const type = this.doc.types.findBy(
      "slug",
      event.target.getAttribute("data-slug")
    );
    if (type && this.lists[type.slug]) {
      this.lists[type.slug].detach();
      delete this.lists[type.slug];
    }
  }
  /**
   * Renders as far as the entry, so that it can be revealed.
   *
   * @param {Entry} model
   */
  paginateTo(model) {
    if (model.type) {
      this.lists[model.getType().slug]?.paginateTo(model);
    }
  }
};

// assets/javascripts/views/sidebar/doc_list.js
var DocList = class extends View {
  static className = "_list";
  static attributes = { role: "navigation" };
  static events = {
    open: "onOpen",
    close: "onClose",
    click: "onClick"
  };
  static routes = { after: "afterRoute" };
  static elements = {
    disabledTitle: "._list-title",
    disabledList: "._disabled-list"
  };
  /** @inheritdoc */
  init() {
    this.lists = {};
    this.addSubview(this.listFocus = new ListFocus(this.el));
    this.addSubview(this.listFold = new ListFold(this.el));
    this.addSubview(this.listSelect = new ListSelect(this.el));
    app.on("ready", () => this.render());
  }
  /** Also activates the type lists and marks the entry being read. */
  activate() {
    if (super.activate()) {
      for (var slug in this.lists) {
        var list = this.lists[slug];
        list.activate();
      }
      this.listSelect.selectCurrent();
    }
  }
  /** Also deactivates the type lists. */
  deactivate() {
    if (super.deactivate()) {
      for (var slug in this.lists) {
        var list = this.lists[slug];
        list.deactivate();
      }
    }
  }
  /** Rebuilds the list from the enabled docs. */
  render() {
    let html = "";
    for (var doc of app.docs.all()) {
      html += this.tmpl("sidebarDoc", doc, {
        fullName: app.docs.countAllBy("name", doc.name) > 1
      });
    }
    this.html(html);
    if (!app.isSingleDoc() && app.disabledDocs.size() !== 0) {
      this.renderDisabled();
    }
  }
  /** Adds the heading for the disabled docs. */
  renderDisabled() {
    this.append(
      this.tmpl("sidebarDisabled", { count: app.disabledDocs.size() })
    );
    this.refreshElements();
    this.renderDisabledList();
  }
  /** Builds the disabled docs, grouping versions of the same doc. */
  renderDisabledList() {
    if (app.settings.get("hideDisabled")) {
      this.removeDisabledList();
    } else {
      this.appendDisabledList();
    }
  }
  /** Shows the disabled docs under their heading. */
  appendDisabledList() {
    let doc;
    let html = "";
    const docs = [].concat(...app.disabledDocs.all() || []);
    while (doc = docs.shift()) {
      if (doc.version != null) {
        var versions = "";
        while (true) {
          versions += this.tmpl("sidebarDoc", doc, { disabled: true });
          if (docs[0]?.name !== doc.name) {
            break;
          }
          doc = docs.shift();
        }
        html += this.tmpl("sidebarDisabledVersionedDoc", doc, versions);
      } else {
        html += this.tmpl("sidebarDoc", doc, { disabled: true });
      }
    }
    this.append(this.tmpl("sidebarDisabledList", html));
    this.disabledTitle.classList.add("open-title");
    this.refreshElements();
  }
  /** Hides the disabled docs again. */
  removeDisabledList() {
    if (this.disabledList) {
      $.remove(this.disabledList);
    }
    this.disabledTitle.classList.remove("open-title");
    this.refreshElements();
  }
  /**
   * Collapses everything and returns to the selected entry.
   *
   * @param {{ revealCurrent?: boolean }} [options]
   */
  reset(options) {
    if (options == null) {
      options = {};
    }
    this.listSelect.deselect();
    if (this.listFocus != null) {
      this.listFocus.blur();
    }
    this.listFold.reset();
    if (options.revealCurrent || app.isSingleDoc()) {
      this.revealCurrent();
    }
  }
  /**
   * Builds the expanded doc's type list.
   *
   * @param {ViewEvent} event
   */
  onOpen(event) {
    $.stopEvent(event);
    const doc = app.docs.findBy("slug", event.target.getAttribute("data-slug"));
    if (doc && !this.lists[doc.slug]) {
      this.lists[doc.slug] = doc.types.isEmpty() ? new EntryList(doc.entries.all()) : new TypeList(doc);
      $.after(event.target, this.lists[doc.slug].el);
    }
  }
  /**
   * Throws away the collapsed doc's type list.
   *
   * @param {ViewEvent} event
   */
  onClose(event) {
    $.stopEvent(event);
    const doc = app.docs.findBy("slug", event.target.getAttribute("data-slug"));
    if (doc && this.lists[doc.slug]) {
      this.lists[doc.slug].detach();
      delete this.lists[doc.slug];
    }
  }
  /** @param {Doc | Entry | Type} model The model to mark as being read. */
  select(model) {
    this.listSelect.selectByHref(model?.fullPath());
  }
  /** @param {Entry} model The entry to expand down to and scroll into view. */
  reveal(model) {
    this.openDoc(model.doc);
    if (model.type) {
      this.openType(model.getType());
    }
    this.focus(model);
    this.paginateTo(model);
    this.scrollTo(model);
  }
  /** @param {Entry} model The entry to move the keyboard focus to. */
  focus(model) {
    if (this.listFocus != null) {
      this.listFocus.focus(this.find(`a[href='${model.fullPath()}']`));
    }
  }
  /** Expands down to the entry being read. */
  revealCurrent() {
    const model = app.router.context.type || app.router.context.entry;
    if (model) {
      this.reveal(model);
      this.select(model);
    }
  }
  /** @param {Doc} doc */
  openDoc(doc) {
    if (app.disabledDocs.contains(doc) && doc.version) {
      this.listFold.open(
        this.find(`[data-slug='${doc.slug_without_version}']`)
      );
    }
    this.listFold.open(this.find(`[data-slug='${doc.slug}']`));
  }
  /** @param {Doc} doc */
  closeDoc(doc) {
    this.listFold.close(this.find(`[data-slug='${doc.slug}']`));
  }
  /** @param {Type} type */
  openType(type) {
    this.listFold.open(
      this.lists[type.doc.slug].find(`[data-slug='${type.slug}']`)
    );
  }
  /**
   * Renders as far as the entry, so that it can be revealed.
   *
   * @param {Entry} model
   */
  paginateTo(model) {
    if (this.lists[model.doc.slug] != null) {
      this.lists[model.doc.slug].paginateTo(model);
    }
  }
  /** @param {Doc | Entry} model The entry to bring into view. */
  scrollTo(model) {
    $.scrollTo(this.find(`a[href='${model.fullPath()}']`), null, "top", {
      margin: app.isMobile() ? 48 : 0
    });
  }
  /** Folds the disabled docs in or out. */
  toggleDisabled() {
    if (this.disabledTitle.classList.contains("open-title")) {
      this.removeDisabledList();
      app.settings.set("hideDisabled", true);
    } else {
      this.appendDisabledList();
      app.settings.set("hideDisabled", false);
    }
  }
  /**
   * Enables the doc behind a row's Enable button.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    const target = $.eventTarget(event);
    if (this.disabledTitle && $.hasChild(this.disabledTitle, target) && target.tagName !== "A") {
      $.stopEvent(event);
      this.toggleDisabled();
      return;
    }
    const slug = target.getAttribute("data-enable");
    if (slug) {
      $.stopEvent(event);
      const doc = app.disabledDocs.findBy("slug", slug);
      if (doc) {
        this.onEnabled = this.onEnabled.bind(this);
        app.enableDoc(doc, this.onEnabled, this.onEnabled);
      }
    }
  }
  /** Rebuilds the list after a doc was enabled. */
  onEnabled() {
    this.reset();
    this.render();
  }
  /**
   * @param {string} route
   * @param {Context} context
   */
  afterRoute(route, context) {
    if (context.init) {
      if (this.activated) {
        this.reset({ revealCurrent: true });
      }
    } else {
      this.select(context.type || context.entry);
    }
  }
};

// assets/javascripts/views/sidebar/results.js
var Results = class extends View {
  static className = "_list";
  static events = { click: "onClick" };
  static routes = { after: "afterRoute" };
  /**
   * @param {Sidebar} sidebar
   * @param {Search} search
   */
  constructor(sidebar, search) {
    super();
    this.sidebar = sidebar;
    this.search = search;
    this.init0();
    this.refreshElements();
  }
  /** Also empties the list. */
  deactivate() {
    if (super.deactivate()) {
      this.empty();
    }
  }
  /** Called by the constructor once `search` is set. */
  init0() {
    this.addSubview(this.listFocus = new ListFocus(this.el));
    this.addSubview(this.listSelect = new ListSelect(this.el));
    this.search.on(
      "results",
      (entries, flags) => this.onResults(
        /** @type {Entry[]} */
        entries,
        /** @type {{ initialResults?: boolean, urlSearch?: boolean }} */
        flags
      )
    ).on("noresults", () => this.onNoResults()).on("clear", () => this.onClear());
  }
  /**
   * @param {Entry[]} entries One batch of matches.
   * @param {{ initialResults?: boolean, urlSearch?: boolean }} flags
   *   `initialResults` marks the first batch of a search; `urlSearch` means
   *   the query came from the URL, so the first result is opened rather than
   *   just focused.
   */
  onResults(entries, flags) {
    if (flags.initialResults) {
      this.listFocus?.blur();
    }
    if (flags.initialResults) {
      this.empty();
    }
    this.append(this.tmpl("sidebarResult", entries));
    if (flags.initialResults) {
      if (flags.urlSearch) {
        this.openFirst();
      } else {
        this.focusFirst();
      }
    }
  }
  /** Shows the empty state. */
  onNoResults() {
    this.html(this.tmpl("sidebarNoResults"));
  }
  /** Empties the list. */
  onClear() {
    this.empty();
  }
  /** Focuses the first result, unless on a phone. */
  focusFirst() {
    if (!app.isMobile()) {
      this.listFocus?.focusOnNextFrame(this.el.firstElementChild);
    }
  }
  /**
   * Focuses the result last opened or focused, or else the first one.
   *
   * @returns {boolean} Whether there was a result to focus.
   */
  refocus() {
    const el = this.listFocus.getCursor() || /** @type {HTMLElement | undefined} */
    this.findByClass("_list-result");
    if (!el) {
      return false;
    }
    this.listFocus.blur();
    this.listFocus.focus(el);
    return true;
  }
  /** Follows the first result. */
  openFirst() {
    this.el.firstElementChild?.click();
  }
  /** @param {Doc} doc The doc that was just enabled from a result. */
  onDocEnabled(doc) {
    app.router.show(doc.fullPath());
    return this.sidebar.onDocEnabled();
  }
  /**
   * @param {string} route
   * @param {Context} context
   */
  afterRoute(route, context) {
    if (route === "entry") {
      this.listSelect.selectByHref(context.entry.fullPath());
    } else {
      this.listSelect.deselect();
    }
  }
  /**
   * Enables the doc behind a result's Enable button.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    if (event.which !== 1) {
      return;
    }
    const slug = $.eventTarget(event).getAttribute("data-enable");
    if (slug) {
      $.stopEvent(event);
      const doc = app.disabledDocs.findBy("slug", slug);
      if (doc) {
        return app.enableDoc(doc, this.onDocEnabled.bind(this, doc), $.noop);
      }
    }
  }
};

// assets/javascripts/views/sidebar/sidebar_hover.js
var SidebarHover = class extends View {
  static itemClass = "_list-hover";
  static events = {
    focus: "onFocus",
    blur: "onBlur",
    mouseover: "onMouseover",
    mouseout: "onMouseout",
    scroll: "onScroll",
    click: "onClick"
  };
  static routes = { after: "onRoute" };
  /** @param {HTMLElement} el The row to show in full, if it is truncated. */
  show(el) {
    if (el !== this.cursor) {
      this.hide();
      const label = (
        /** @type {HTMLElement} */
        el.lastElementChild || el
      );
      if (this.isTarget(el) && this.isTruncated(label)) {
        this.cursor = el;
        this.clone = this.makeClone(this.cursor);
        $.append(document.body, this.clone);
        if (this.offsetTop == null) {
          this.offsetTop = this.el.offsetTop;
        }
        this.position();
      }
    }
  }
  /** Takes the copy off the page. */
  hide() {
    if (this.cursor) {
      $.remove(this.clone);
      this.cursor = this.clone = null;
    }
  }
  /** Lines the copy up with the row, hiding it once the row scrolls out of view. */
  position() {
    if (this.cursor) {
      const rect = $.rect(this.cursor);
      if (rect.top >= this.offsetTop) {
        this.clone.style.top = rect.top + "px";
        this.clone.style.left = rect.left + "px";
      } else {
        this.hide();
      }
    }
  }
  /**
   * @param {HTMLElement} el
   * @returns {HTMLElement} A copy of the row, positioned over the original.
   */
  makeClone(el) {
    const clone = (
      /** @type {HTMLElement} */
      el.cloneNode(true)
    );
    clone.classList.add("clone");
    return clone;
  }
  /**
   * @param {HTMLElement} el
   * @returns {boolean} Whether the row is one that can be hovered.
   */
  isTarget(el) {
    return el.classList?.contains(this.statics().itemClass);
  }
  /**
   * @param {HTMLElement} el
   * @returns {boolean}
   */
  isSelected(el) {
    return el.classList.contains("active");
  }
  /**
   * @param {HTMLElement} el
   * @returns {boolean} Whether the label is clipped by its row.
   */
  isTruncated(el) {
    return el.scrollWidth > el.offsetWidth;
  }
  /** @param {ViewEvent} event */
  onFocus(event) {
    this.focusTime = Date.now();
    this.show(event.target);
  }
  /** Hides the tooltip. */
  onBlur() {
    this.hide();
  }
  /** @param {ViewMouseEvent} event */
  onMouseover(event) {
    if (this.isTarget(event.target) && !this.isSelected(event.target) && this.mouseActivated()) {
      this.show(event.target);
    }
  }
  /** @param {ViewMouseEvent} event */
  onMouseout(event) {
    if (this.isTarget(event.target) && this.mouseActivated()) {
      this.hide();
    }
  }
  /** @returns {boolean} Whether the pointer, rather than the keyboard, is driving. */
  mouseActivated() {
    return !this.focusTime || Date.now() - this.focusTime > 500;
  }
  /** Keeps the copy lined up as the sidebar scrolls. */
  onScroll() {
    this.position();
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.target === this.clone) {
      $.click(this.cursor);
    }
  }
  /** Hides the tooltip on navigation. */
  onRoute() {
    this.hide();
  }
};

// assets/javascripts/views/sidebar/sidebar.js
var Sidebar = class extends View {
  static el = "._sidebar";
  static events = {
    focus: "onFocus",
    select: "onSelect",
    click: "onClick"
  };
  static routes = { after: "afterRoute" };
  static shortcuts = {
    altR: "onAltR",
    altSlash: "onAltSlash",
    escape: "onEscape"
  };
  /** @inheritdoc */
  init() {
    if (!app.isMobile()) {
      this.addSubview(this.hover = new SidebarHover(this.el));
    }
    this.addSubview(this.search = new Search());
    this.search.on("searching", () => this.onSearching()).on("clear", () => this.onSearchClear()).scope.on(
      "change",
      (newDoc, previousDoc) => this.onScopeChange(
        /** @type {Doc} */
        newDoc,
        /** @type {Doc} */
        previousDoc
      )
    );
    this.results = new Results(this, this.search);
    this.docList = new DocList();
    app.on("ready", () => this.onReady());
    $.on(document.documentElement, "mouseleave", () => this.hide());
    $.on(
      document.documentElement,
      "mouseenter",
      () => this.resetDisplay({ forceNoHover: false })
    );
  }
  /** Slides the sidebar away, on the layouts where it overlays the content. */
  hide() {
    this.removeClass("show");
  }
  /** Slides the sidebar back in. */
  display() {
    this.addClass("show");
  }
  /**
   * @param {{ forceNoHover?: boolean }} [options] Pass `forceNoHover: false`
   *   to let the sidebar reopen on hover again.
   */
  resetDisplay(options) {
    if (options == null) {
      options = {};
    }
    if (!this.hasClass("show")) {
      return;
    }
    this.removeClass("show");
    if (options.forceNoHover !== false && !this.hasClass("no-hover")) {
      this.addClass("no-hover");
      this.resetHoverOnMouseMove = this.resetHoverOnMouseMove.bind(this);
      $.on(window, "mousemove", this.resetHoverOnMouseMove);
    }
  }
  /** Re-enables hover once the pointer moves again. */
  resetHoverOnMouseMove() {
    $.off(window, "mousemove", this.resetHoverOnMouseMove);
    return requestAnimationFrame(() => this.resetHover());
  }
  /** Re-enables opening the sidebar on hover. */
  resetHover() {
    return this.removeClass("no-hover");
  }
  /** @param {unknown} view The view to show below the search field. */
  showView(view) {
    if (this.view !== view) {
      if (this.hover != null) {
        this.hover.hide();
      }
      this.saveScrollPosition();
      if (this.view != null) {
        this.view.deactivate();
      }
      this.view = view;
      this.render();
      this.view.activate();
      this.restoreScrollPosition();
    }
  }
  /** Shows whichever of the doc list and the results belongs on screen. */
  render() {
    this.html(this.view);
  }
  /** Swaps the doc list in, restoring where it was scrolled to. */
  showDocList() {
    this.showView(this.docList);
  }
  /** Swaps the results in, remembering where the doc list was scrolled to. */
  showResults() {
    this.display();
    this.showView(this.results);
  }
  /** Clears the search and returns the doc list to the entry being read. */
  reset() {
    this.display();
    this.showDocList();
    this.docList.reset();
    this.search.reset();
  }
  /** Renders once the docs have loaded. */
  onReady() {
    this.view = this.docList;
    this.render();
    this.view.activate();
  }
  /**
   * @param {Doc} [newDoc] The doc the search is now scoped to.
   * @param {Doc} [previousDoc] The doc it was scoped to before.
   */
  onScopeChange(newDoc, previousDoc) {
    if (previousDoc) {
      this.docList.closeDoc(previousDoc);
    }
    if (newDoc) {
      this.docList.reveal(newDoc.toEntry());
    } else {
      this.scrollToTop();
    }
  }
  /** Remembers where the doc list is scrolled to. */
  saveScrollPosition() {
    if (this.view === this.docList) {
      this.scrollTop = this.el.scrollTop;
    }
  }
  /** Puts the doc list back where it was. */
  restoreScrollPosition() {
    if (this.view === this.docList && this.scrollTop) {
      this.el.scrollTop = this.scrollTop;
      this.scrollTop = null;
    } else {
      this.scrollToTop();
    }
  }
  /** Scrolls the sidebar to the top. */
  scrollToTop() {
    this.el.scrollTop = 0;
  }
  /** Swaps in the results. */
  onSearching() {
    this.showResults();
  }
  /** Swaps the doc list back in. */
  onSearchClear() {
    this.resetDisplay();
    this.showDocList();
  }
  /** @param {ViewEvent} event */
  onFocus(event) {
    this.display();
    if (event.target !== this.el) {
      $.scrollTo(event.target, this.el, "continuous", { bottomGap: 2 });
    }
  }
  /** Keeps the selected row in view. */
  onSelect() {
    this.resetDisplay();
  }
  /** @param {ViewMouseEvent} event */
  onClick(event) {
    if (event.which !== 1) {
      return;
    }
    if ($.eventTarget(event).hasAttribute?.("data-reset-list")) {
      $.stopEvent(event);
      this.onAltR();
    }
  }
  /** Returns the doc list to the entry being read. */
  onAltR() {
    this.reset();
    this.docList.reset({ revealCurrent: true });
    this.display();
  }
  /**
   * Shows the search results again, e.g. after the sidebar hid itself on
   * opening one. Searches again if they are gone.
   */
  onAltSlash() {
    if (!this.search.input.value) {
      this.display();
      this.search.input.focus();
    } else if (this.view === this.results && this.results.refocus()) {
      this.display();
    } else {
      this.search.search();
    }
  }
  /** Clears the search. */
  onEscape() {
    const doc = this.search.getScopeDoc();
    this.reset();
    this.resetDisplay();
    if (doc) {
      this.docList.reveal(doc.toEntry());
    } else {
      this.scrollToTop();
    }
  }
  /** Rebuilds after a doc was enabled from a result. */
  onDocEnabled() {
    this.docList.onEnabled();
    this.reset();
  }
  /**
   * @param {string} name
   * @param {Context} context
   */
  afterRoute(name, context) {
    if ((app.shortcuts.eventInProgress != null ? app.shortcuts.eventInProgress.name : void 0) === "escape") {
      return;
    }
    if (!context.init && app.router.isIndex()) {
      this.reset();
    }
    this.resetDisplay();
  }
};

// assets/javascripts/views/layout/document.js
var AppDocument = class extends View {
  static el = document;
  static events = { visibilitychange: "onVisibilityChange" };
  static shortcuts = {
    help: "onHelp",
    preferences: "onPreferences",
    escape: "onEscape",
    superLeft: "onBack",
    superRight: "onForward"
  };
  static routes = { after: "afterRoute" };
  /** @inheritdoc */
  init() {
    this.menu = new Menu();
    this.sidebar = new Sidebar();
    this.addSubview(this.sidebar);
    this.addSubview(this.menu);
    if (Resizer.isSupported()) {
      this.resizer = new Resizer();
      this.addSubview(this.resizer);
    }
    this.content = new Content();
    this.addSubview(this.content);
    if (!app.isSingleDoc() && !app.isMobile()) {
      this.path = new Path();
      this.addSubview(this.path);
    }
    if (!app.isSingleDoc()) {
      this.settings = new SettingsView();
    }
    $.on(document.body, "click", this.onClick);
    this.activate();
  }
  /** @param {string} [title] Prefixed to the app's name, or omitted for the app's name alone. */
  setTitle(title) {
    return this.el.title = title ? `${title} — CharanDocs` : "CharanDocs";
  }
  /** @param {string} route */
  afterRoute(route) {
    if (route === "settings") {
      if (this.settings != null) {
        this.settings.activate();
      }
    } else {
      if (this.settings != null) {
        this.settings.deactivate();
      }
    }
  }
  /**
   * Reloads when the viewport crossed the phone-layout threshold while the
   * tab was in the background, e.g. after the device was rotated.
   */
  onVisibilityChange() {
    if (document.visibilityState !== "visible") {
      return;
    }
    this.delay(() => {
      if (app.isMobile() !== Mobile.detect()) {
        location2.reload();
      }
    }, 300);
  }
  /** Opens the keyboard shortcuts. */
  onHelp() {
    app.router.show("/help#shortcuts");
  }
  /** Opens the preferences. */
  onPreferences() {
    app.router.show("/settings");
  }
  /** Goes up to the doc's index, or to the app's index. */
  onEscape() {
    const path2 = !app.isSingleDoc() || location2.pathname === app.doc.fullPath() ? "/" : app.doc.fullPath();
    app.router.show(path2);
  }
  /** Goes back. */
  onBack() {
    history2.back();
  }
  /** Goes forward. */
  onForward() {
    history2.forward();
  }
  /**
   * Runs the `data-behavior` the click landed on, if any.
   *
   * @param {ViewMouseEvent} event
   */
  onClick(event) {
    const target = $.eventTarget(event);
    if (!target.hasAttribute("data-behavior")) {
      return;
    }
    $.stopEvent(event);
    switch (target.getAttribute("data-behavior")) {
      case "back":
        history2.back();
        break;
      case "reload":
        location2.reload();
        break;
      case "reboot":
        app.reboot();
        break;
      case "hard-reload":
        app.reload();
        break;
      case "reset":
        if (confirm("Are you sure you want to reset CharanDocs? This clears your preferences and offline docs. My Library is kept.")) {
          app.reset();
        }
        break;
      case "accept-analytics":
        app.settings.set("analyticsConsent", 1);
        app.reboot();
        break;
      case "decline-analytics":
        app.settings.set("analyticsConsent", 0);
        app.reboot();
        break;
    }
  }
};

// assets/javascripts/views/misc/news.js
var News = class extends Notif {
  static className = "_notif _notif-news";
  static defaultOptions = { autoHide: 3e4 };
  /** @inheritdoc */
  init0() {
    this.unreadNews = this.getUnreadNews();
    if (this.unreadNews.length) {
      this.show();
    }
    this.markAllAsRead();
  }
  /** @inheritdoc */
  render() {
    this.html(notifNews(this.unreadNews));
  }
  /**
   * @returns {Array<[string, ...string[]]>} The changelog entries published
   *   since the user last saw it.
   */
  getUnreadNews() {
    const time = this.getLastReadTime();
    if (!time) {
      return [];
    }
    const result = [];
    for (var entry of news) {
      if (new Date(entry[0]).getTime() <= time) {
        break;
      }
      result.push(entry);
    }
    return result;
  }
  /** @returns {number} When the newest entry was published, in milliseconds. */
  getLastNewsTime() {
    return new Date(news[0][0]).getTime();
  }
  /** @returns {number} When the user last saw the changelog, in milliseconds. */
  getLastReadTime() {
    return app.settings.get("news");
  }
  /** Records that the user has seen every entry. */
  markAllAsRead() {
    app.settings.set("news", this.getLastNewsTime());
  }
};

// assets/javascripts/views/misc/tip.js
var Tip = class extends Notif {
  static className = "_notif _notif-tip";
  static defautOptions = { autoHide: false };
  /** @inheritdoc */
  render() {
    this.html(this.tmpl(`tip${this.type}`));
  }
};

// assets/javascripts/views/misc/updates.js
var Updates = class extends Notif {
  static className = "_notif _notif-news";
  static defautOptions = { autoHide: 3e4 };
  /** @inheritdoc */
  init0() {
    this.lastUpdateTime = this.getLastUpdateTime();
    this.updatedDocs = this.getUpdatedDocs();
    this.updatedDisabledDocs = this.getUpdatedDisabledDocs();
    if (this.updatedDocs.length > 0 || this.updatedDisabledDocs.length > 0) {
      this.show();
    }
    this.markAllAsRead();
  }
  /** @inheritdoc */
  render() {
    this.html(
      notifUpdates(this.updatedDocs, this.updatedDisabledDocs)
    );
  }
  /** @returns {Doc[]} Enabled docs built since the last time updates were shown. */
  getUpdatedDocs() {
    if (!this.lastUpdateTime) {
      return [];
    }
    return Array.from(app.docs.all()).filter(
      (doc) => doc.mtime > this.lastUpdateTime
    );
  }
  /**
   * @returns {Doc[]} Disabled docs built since then, but only where another
   *   version of the same doc is enabled.
   */
  getUpdatedDisabledDocs() {
    if (!this.lastUpdateTime) {
      return [];
    }
    const result = [];
    for (var doc of Array.from(app.disabledDocs.all())) {
      if (doc.mtime > this.lastUpdateTime && app.docs.findBy("slug_without_version", doc.slug_without_version)) {
        result.push(doc);
      }
    }
    return result;
  }
  /** @returns {number} When updates were last shown, as a Unix timestamp. */
  getLastUpdateTime() {
    return app.settings.get("version");
  }
  /** Records that the user has seen the current set of releases. */
  markAllAsRead() {
    app.settings.set(
      "version",
      config.env === "production" ? config.version : Math.floor(Date.now() / 1e3)
    );
  }
};

// assets/javascripts/app/app.js
var App = class extends Events {
  /**
   * The manifest of every available doc, set by docs.js.erb. Deleted once the
   * docs have been read into the collections.
   *
   * @type {DocData[] | undefined}
   */
  DOCS;
  /**
   * In single-doc mode, the one doc being shown, read off the body. Deleted
   * once it has been read.
   *
   * @type {DocData | undefined}
   */
  DOC;
  /**
   * The `window.onerror` handler that was installed before ours, if any.
   *
   * @type {unknown}
   */
  previousErrorHandler;
  /**
   * The stores and mode of the most recent IndexedDB transaction, tracked by
   * app/db.js so that a hung transaction can be reported.
   *
   * @type {[string | string[], IDBTransactionMode] | undefined}
   */
  lastIDBTransaction;
  /** Wires up the app and boots it. Called once the document is ready. */
  init() {
    try {
      this.initErrorTracking();
    } catch (error2) {
    }
    if (!this.browserCheck()) {
      return;
    }
    this.el = $("._app");
    this.localStorage = new LocalStorageStore();
    if (AppServiceWorker.isEnabled()) {
      this.serviceWorker = new AppServiceWorker();
    }
    this.settings = new Settings();
    this.db = new DB();
    this.settings.initLayout();
    this.docs = new Docs();
    this.disabledDocs = new Docs();
    this.entries = new Entries();
    this.router = new Router();
    this.shortcuts = new Shortcuts();
    this.document = new AppDocument();
    if (this.isMobile()) {
      this.mobile = new Mobile();
    }
    if (document.body.hasAttribute("data-doc")) {
      this.DOC = JSON.parse(document.body.getAttribute("data-doc"));
      this.bootOne();
    } else if (this.DOCS) {
      this.bootAll();
    } else {
      this.onBootError();
    }
  }
  /**
   * @returns {boolean} Whether to carry on booting. Replaces the page with a
   *   warning when the browser is too old.
   */
  browserCheck() {
    if (this.isSupportedBrowser()) {
      return true;
    }
    document.body.innerHTML = /** @type {string} */
    unsupportedBrowser;
    this.hideLoadingScreen();
    return false;
  }
  /** Wires up Sentry and the global error handlers. */
  initErrorTracking() {
    if (this.isInvalidLocation()) {
      new Notif("InvalidLocation");
    } else {
      if (config.sentry_dsn) {
        Raven.config(config.sentry_dsn, {
          release: config.release,
          whitelistUrls: [location2.host],
          includePaths: [location2.host],
          ignoreErrors: [/NPObject/, /NS_ERROR/, /^null$/, /EvalError/],
          tags: {
            mode: this.isSingleDoc() ? "single" : "full",
            iframe: (window.top !== window).toString(),
            electron: (!!window.process?.versions?.electron).toString()
          },
          shouldSendCallback: () => {
            try {
              if (this.isAndroidWebview()) {
                return false;
              }
            } catch (error2) {
            }
            return true;
          },
          dataCallback(data) {
            try {
              data.user ||= {};
              Object.assign(data.user, app.settings.dump());
              if (data.user.docs) {
                data.user.docs = data.user.docs.split("/");
              }
              if (app.lastIDBTransaction) {
                data.user.lastIDBTransaction = app.lastIDBTransaction;
              }
              data.tags.scriptCount = document.scripts.length;
            } catch (error2) {
            }
            return data;
          }
        }).install();
      }
      this.previousErrorHandler = onerror;
      window.onerror = this.onWindowError.bind(this);
      SettingsStore.onBlocked = this.onStorageBlocked;
    }
  }
  /** Boots in single-doc mode, with only the doc named on the body. */
  bootOne() {
    this.doc = new Doc(this.DOC);
    this.docs.reset([this.doc]);
    this.doc.load(this.start.bind(this), this.onBootError.bind(this), {
      readCache: true
    });
    new Notice("singleDoc", this.doc);
    delete this.DOC;
  }
  /** Boots with every doc in the manifest, enabled or not. */
  async bootAll() {
    const docs = this.settings.getDocs();
    for (var doc of this.DOCS) {
      (docs.includes(
        /** @type {string} */
        doc.slug
      ) ? this.docs : this.disabledDocs).add(doc);
    }
    delete this.DOCS;
    this.migrateDocs();
    await this.migrateToLatestVersions();
    this.docs.load(this.start.bind(this), this.onBootError.bind(this), {
      readCache: true,
      writeCache: true
    });
  }
  /** Builds the search index from the loaded docs and starts routing. */
  start() {
    let doc;
    for (doc of this.docs.all()) {
      this.entries.add(doc.toEntry());
    }
    for (doc of this.disabledDocs.all()) {
      this.entries.add(doc.toEntry());
    }
    for (doc of this.docs.all()) {
      this.initDoc(doc);
    }
    this.trigger("ready");
    this.router.start();
    this.hideLoadingScreen();
    setTimeout(() => {
      if (!this.doc) {
        this.welcomeBack();
      }
      return this.removeEvent("ready bootError");
    }, 50);
  }
  /**
   * Adds a doc's types and entries to the search index.
   *
   * @param {Doc} doc
   */
  initDoc(doc) {
    for (var type of doc.types.all()) {
      doc.entries.add(type.toEntry());
    }
    this.entries.add(doc.entries.all());
    learn.setup(doc);
  }
  /** Re-points enabled slugs that have since been renamed or reorganized. */
  migrateDocs() {
    let needsSaving;
    for (var slug of this.settings.getDocs()) {
      if (!this.docs.findBy("slug", slug)) {
        var doc;
        needsSaving = true;
        if (slug === "webpack~2") {
          doc = this.disabledDocs.findBy("slug", "webpack");
        }
        if (slug === "angular~4_typescript") {
          doc = this.disabledDocs.findBy("slug", "angular");
        }
        if (slug === "angular~2_typescript") {
          doc = this.disabledDocs.findBy("slug", "angular~2");
        }
        if (!doc) {
          doc = this.disabledDocs.findBy("slug_without_version", slug);
        }
        if (doc) {
          this.disabledDocs.remove(doc);
          this.docs.add(doc);
        }
      }
    }
    if (needsSaving) {
      this.saveDocs();
    }
  }
  /**
   * With the "latest version" preference enabled, replace the enabled docs for
   * which a newer version is available with that version.
   */
  async migrateToLatestVersions() {
    if (!this.settings.get("autoLatestVersion")) {
      return;
    }
    const allDocs = this.docs.all().concat(this.disabledDocs.all());
    const migrations = /* @__PURE__ */ new Map();
    for (const outdated of this.docs.all()) {
      const latest = outdated.findLatestVersion(allDocs);
      if (latest === outdated) {
        continue;
      }
      if (!migrations.has(latest)) {
        migrations.set(latest, []);
      }
      migrations.get(latest).push(outdated);
    }
    const loaded = await this.loadLatestVersions([...migrations.keys()]);
    let needsSaving;
    for (const [latest, outdatedDocs] of migrations) {
      if (!loaded.has(latest)) {
        continue;
      }
      for (const outdated of outdatedDocs) {
        this.docs.remove(outdated);
        this.disabledDocs.add(outdated);
      }
      if (!this.docs.contains(latest)) {
        this.disabledDocs.remove(latest);
        this.docs.add(latest);
      }
      needsSaving = true;
    }
    if (needsSaving) {
      this.docs.sort();
      this.saveDocs();
    }
  }
  /**
   * Saving drops the offline data of the docs that are disabled, so the index
   * of their latest version has to load before they are replaced. Loads no
   * more docs at once than Docs#load does.
   *
   * @param {Doc[]} docs
   * @returns {Promise<Set<unknown>>} The docs whose index loaded.
   */
  async loadLatestVersions(docs) {
    const loaded = /* @__PURE__ */ new Set();
    let i2 = 0;
    const next = async () => {
      while (i2 < docs.length) {
        const doc = docs[i2++];
        const success = await new Promise(
          (resolve) => doc.load(
            () => resolve(true),
            () => resolve(false),
            { readCache: true, writeCache: true }
          )
        );
        if (success) {
          loaded.add(doc);
        }
      }
    };
    await Promise.all(
      Array.from(
        { length: Math.min(docs.length, Docs.CONCURRENCY) },
        next
      )
    );
    return loaded;
  }
  /**
   * Turns a doc on, loading its index and installing it when the user has
   * asked for that.
   *
   * @param {Doc} doc
   * @param {() => void} _onSuccess
   * @param {() => void} onError
   */
  enableDoc(doc, _onSuccess, onError) {
    if (this.docs.contains(doc)) {
      return;
    }
    const onSuccess = () => {
      if (this.docs.contains(doc)) {
        return;
      }
      this.disabledDocs.remove(doc);
      this.docs.add(doc);
      this.docs.sort();
      this.initDoc(doc);
      this.saveDocs();
      if (app.settings.get("autoInstall")) {
        doc.install(_onSuccess, onError);
      } else {
        _onSuccess();
      }
    };
    doc.load(onSuccess, onError, { writeCache: true });
  }
  /** Stores the enabled docs and brings the offline database in line. */
  saveDocs() {
    this.settings.setDocs(this.docs.all().map((doc) => doc.slug));
    this.db.migrate();
    return this.serviceWorker != null ? this.serviceWorker.updateInBackground() : void 0;
  }
  /** Shows what's new since the user's last visit, and starts the update checks. */
  welcomeBack() {
    let visitCount = this.settings.get("count");
    this.settings.set("count", ++visitCount);
    if (visitCount === 5) {
      new Notif("Share", { autoHide: null });
    }
    new News();
    new Updates();
    return this.updateChecker = new UpdateChecker();
  }
  /** Reloads the app, keeping the current path. */
  reboot() {
    if (location2.pathname !== "/" && location2.pathname !== "/settings") {
      location2.href = `/#${location2.pathname}`;
    } else {
      location2.href = "/";
    }
  }
  /** Drops the cached indexes and reloads the app. */
  reload() {
    this.db.clearIndexes(() => {
      if (this.serviceWorker) {
        this.serviceWorker.reload();
      } else {
        this.reboot();
      }
    });
  }
  /**
   * Clears the preferences and the offline data, and returns to the index.
   * What the user wrote stays: My Library has its own button for deleting it.
   */
  reset() {
    const library = notebook.read();
    this.localStorage.reset();
    notebook.import(library);
    this.settings.reset();
    if (this.db != null) {
      this.db.reset();
    }
    if (this.serviceWorker != null) {
      this.serviceWorker.update();
    }
    location2.href = "/";
  }
  /**
   * Shows a tip, unless the user has already seen it.
   *
   * @param {string} tip
   */
  showTip(tip) {
    if (this.isSingleDoc()) {
      return;
    }
    const tips = this.settings.getTips();
    if (!tips.includes(tip)) {
      tips.push(tip);
      this.settings.setTips(tips);
      new Tip(tip);
    }
  }
  /** Takes the boot screen down. */
  hideLoadingScreen() {
    if ($.overlayScrollbarsEnabled()) {
      document.body.classList.add("_overlay-scrollbars");
    }
    document.documentElement.classList.remove("_booting");
  }
  /** @param {...unknown} args */
  onBootError(...args) {
    this.trigger("bootError");
    this.hideLoadingScreen();
  }
  /** Warns the user that the offline database has outgrown its quota. Once. */
  onQuotaExceeded() {
    if (this.quotaExceeded) {
      return;
    }
    this.quotaExceeded = true;
    new Notif("QuotaExceeded", { autoHide: null });
  }
  /**
   * Warns the user that storage is blocked, so preferences won't stick. Once.
   *
   * @param {string} key
   * @param {unknown} value What was written.
   * @param {unknown} actual What was read back.
   */
  onStorageBlocked(key, value2, actual) {
    if (this.storageBlocked) {
      return;
    }
    this.storageBlocked = true;
    new Notif("StorageBlocked", { autoHide: null });
    Raven.captureMessage(`StorageBlocked/${key}`, {
      level: "warning",
      extra: { value: value2, actual }
    });
  }
  /** @param {...unknown} args The `window.onerror` arguments. */
  onWindowError(...args) {
    if (this.storageBlocked) {
      return;
    }
    if (this.isAppError(
      args[0],
      /** @type {string} */
      args[1]
    )) {
      if (typeof this.previousErrorHandler === "function") {
        this.previousErrorHandler(...args);
      }
      this.hideLoadingScreen();
      if (!this.errorNotif) {
        this.errorNotif = new Notif("Error");
      }
      this.errorNotif.show();
    }
  }
  /**
   * @param {unknown} error
   * @param {string} [file] Where the error came from.
   * @returns {boolean} Whether the error came from the app rather than an
   *   external script.
   */
  isAppError(error2, file2) {
    return !!file2 && file2.startsWith(location2.origin) && file2.endsWith(".js");
  }
  /** @returns {boolean} Whether the browser has everything the app needs. */
  isSupportedBrowser() {
    try {
      const features = {
        bind: !!Function.prototype.bind,
        pushState: !!history2.pushState,
        matchMedia: !!window.matchMedia,
        insertAdjacentHTML: !!document.body.insertAdjacentHTML,
        defaultPrevented: document.createEvent("CustomEvent").defaultPrevented === false,
        cssVariables: !!CSS.supports?.("(--t: 0)")
      };
      for (var key in features) {
        var value2 = features[key];
        if (!value2) {
          Raven.captureMessage(`unsupported/${key}`, { level: "info" });
          return false;
        }
      }
      return true;
    } catch (error2) {
      Raven.captureMessage("unsupported/exception", {
        level: "info",
        extra: { error: error2 }
      });
      return false;
    }
  }
  /** @returns {boolean} Whether the app is showing one doc rather than all of them. */
  isSingleDoc() {
    return document.body.hasAttribute("data-doc");
  }
  /** @returns {boolean} Whether to use the phone layout. Decided once. */
  isMobile() {
    return this._isMobile != null ? this._isMobile : this._isMobile = Mobile.detect();
  }
  /** @returns {boolean} Whether the app is inside an Android webview. Decided once. */
  isAndroidWebview() {
    return this._isAndroidWebview != null ? this._isAndroidWebview : this._isAndroidWebview = Mobile.detectAndroidWebview();
  }
  /** @returns {boolean} Whether the app is being served from someone else's domain. */
  isInvalidLocation() {
    return config.env === "production" && !!config.production_host && !location2.host.startsWith(config.production_host);
  }
};
var app = new App();

// static/start.js
addEventListener("click", (event) => {
  const button = (
    /** @type {HTMLElement} */
    event.target.closest?.("button[type=submit], input[type=submit]")
  );
  const form = (
    /** @type {HTMLButtonElement | null} */
    button?.form
  );
  if (!form) return;
  event.preventDefault();
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}, true);
app.DOCS = docs_default;
app.init();
