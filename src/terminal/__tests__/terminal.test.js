import { describe, it, expect } from 'vitest';
import { tokenize, levenshtein, suggestCommand } from '../parser.js';
import { longestCommonPrefix, completeInput } from '../completion.js';
import { executeCommand } from '../commands/index.js';
import {
  profile,
  socials,
  system,
  projects,
  experiences,
  skills,
  sections,
  quickCommands,
} from '../../data/portfolioData.js';
import { getVirtualFiles } from '../files.js';

describe('Portfolio Data Contract (Precision Engineering & R&D Lab)', () => {
  it('exposes profile affiliations and focus areas', () => {
    expect(profile.affiliations).toEqual(['UFPB', 'TAIL', 'Cortechx League', 'LASER Lab']);
    expect(profile.focusAreas).toEqual([
      'Machine Learning & Audio DSP',
      'Combinatorial Optimization',
      'C++/Python Systems',
    ]);
    expect(Array.isArray(profile.bio)).toBe(true);
    expect(profile.bio.length).toBeGreaterThanOrEqual(2);
  });

  it('defines structured architecture pipelines and flagship hierarchy for all projects', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'rtvp-ms-vns',
      'music2chart',
      'semear',
      'neuroevolution-snake',
      'structured-recommendation-system',
    ]);

    const flagship = projects.find((p) => p.slug === 'rtvp-ms-vns');
    expect(flagship.flagship).toBe(true);
    expect(
      projects.filter((p) => p.slug !== 'rtvp-ms-vns').every((p) => p.flagship === false)
    ).toBe(true);

    for (const project of projects) {
      expect(project.domain).toBeTruthy();
      expect(project.role).toBeTruthy();
      expect(Array.isArray(project.metrics)).toBe(true);
      expect(project.metrics.length).toBeGreaterThan(0);
      expect(project.architecture).toBeDefined();
      expect(project.architecture.summary).toBeTruthy();
      expect(project.architecture.nodes.map((n) => n.stage)).toEqual([
        'INPUT / INGESTION',
        'CORE ENGINE',
        'OUTPUT / RUNTIME',
      ]);
    }
  });

  it('defines research lab experiences with id, domain, and active-voice descriptions', () => {
    expect(experiences.map((e) => e.title)).toEqual(['TAIL', 'Cortechx League', 'LASER Lab']);
    for (const exp of experiences) {
      expect(exp.id).toBeTruthy();
      expect(exp.domain).toBeTruthy();
      expect(exp.description).toBeTruthy();
    }
  });

  it('organizes skills into 3 capability layers (01..03)', () => {
    expect(skills.map((s) => s.layer)).toEqual(['01', '02', '03']);
    expect(skills.map((s) => s.title)).toEqual([
      'Machine Learning & AI',
      'Optimization & C++ Systems',
      'Data Engineering & Backend Systems',
    ]);
    for (const layer of skills) {
      expect(layer.slug).toBeTruthy();
      expect(layer.subtitle).toBeTruthy();
      expect(layer.description).toBeTruthy();
      expect(Array.isArray(layer.items)).toBe(true);
      expect(layer.items.length).toBeGreaterThan(0);
    }
  });

  it('defines clean engineering section labels (01..05) without bash commands', () => {
    expect(sections.map((s) => s.index)).toEqual(['01', '02', '03', '04', '05']);
    for (const sec of sections) {
      expect(sec.label).not.toMatch(/ls -l|journalctl|cat |tree /);
      expect(sec.title).not.toMatch(/ls -l|journalctl|cat |tree /);
    }
    expect(Array.isArray(socials)).toBe(true);
    expect(Array.isArray(quickCommands)).toBe(true);
  });
});

describe('Terminal Parser', () => {
  it('tokenizes simple strings', () => {
    expect(tokenize('cat about.txt')).toEqual(['cat', 'about.txt']);
  });

  it('tokenizes quotes and flags properly', () => {
    expect(tokenize('echo "hello world" -n')).toEqual(['echo', 'hello world', '-n']);
    expect(tokenize("cd 'projects folder'")).toEqual(['cd', 'projects folder']);
  });

  it('computes levenshtein distance correctly', () => {
    expect(levenshtein('projects', 'projcts')).toBe(1);
    expect(levenshtein('help', 'help')).toBe(0);
  });

  it('suggests closest command on typo', () => {
    const candidates = ['about', 'projects', 'skills', 'contact', 'help'];
    expect(suggestCommand('projcts', candidates)).toBe('projects');
    expect(suggestCommand('hlp', candidates)).toBe('help');
    expect(suggestCommand('xyz123', candidates)).toBeNull();
  });
});

describe('Terminal Autocomplete Engine', () => {
  it('calculates longest common prefix', () => {
    expect(longestCommonPrefix(['project', 'projects', 'project-detail'])).toBe('project');
    expect(longestCommonPrefix(['cat', 'cd'])).toBe('c');
  });

  it('completes single matching command name with a space', () => {
    const result = completeInput('pro', {
      commandNames: ['about', 'projects', 'skills'],
      sections: ['home', 'projects'],
      projectSlugs: ['neuroevolution-snake'],
      files: ['about.txt'],
    });
    expect(result.input).toBe('projects ');
  });

  it('completes argument for cd and open', () => {
    const result = completeInput('open neuro', {
      commandNames: ['open'],
      sections: ['home', 'projects'],
      projectSlugs: ['neuroevolution-snake'],
      files: ['about.txt'],
    });
    expect(result.input).toBe('open neuroevolution-snake ');
  });

  it('completes argument for open with music2chart', () => {
    const result = completeInput('open mus', {
      commandNames: ['open'],
      sections: ['home', 'projects'],
      projectSlugs: ['music2chart', 'neuroevolution-snake'],
      files: ['about.txt', 'projects/music2chart.md'],
    });
    expect(result.input).toBe('open music2chart ');
  });
});

describe('Command Execution Engine', () => {
  const context = {
    profile,
    system,
    projects,
    sections,
    files: getVirtualFiles(),
    history: [],
  };

  it('executes whoami / about and returns scrollTo effect', () => {
    const res = executeCommand('whoami', context);
    expect(res.exitCode).toBe(0);
    expect(res.effects.some((e) => e.type === 'scrollTo' && e.id === 'about')).toBe(true);
  });

  it('executes open music2chart and returns scrollTo and highlight effects', () => {
    const res = executeCommand('open music2chart', context);
    expect(res.exitCode).toBe(0);
    expect(res.output[0].text).toContain('Music2Chart');
    expect(res.effects.some((e) => e.type === 'highlight' && e.slug === 'music2chart')).toBe(true);
  });

  it('executes cat projects/music2chart.md and displays project markdown', () => {
    const res = executeCommand('cat projects/music2chart.md', context);
    expect(res.exitCode).toBe(0);
    expect(res.output[0].text).toContain('Music2Chart');
    expect(res.output[0].text).toContain('PyTorch');
  });

  it('executes help and lists commands', () => {
    const res = executeCommand('help', context);
    expect(res.exitCode).toBe(0);
    expect(res.output[0].view).toBe('help');
  });

  it('handles multi-word aliases like ls -l projects/', () => {
    const res = executeCommand('ls -l projects/', context);
    expect(res.exitCode).toBe(0);
    expect(res.output[0].view).toBe('lsProjects');
  });

  it('returns typo suggestions on unknown commands (exitCode 127)', () => {
    const res = executeCommand('projcts', context);
    expect(res.exitCode).toBe(127);
    expect(res.output[0].text).toContain("Did you mean: 'projects'?");
  });

  it('handles easter egg sudo with exitCode 1', () => {
    const res = executeCommand('sudo rm -rf /', context);
    expect(res.exitCode).toBe(1);
    expect(res.output[1].text).toContain('Permission denied');
  });
});
