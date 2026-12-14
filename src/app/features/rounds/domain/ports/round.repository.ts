import { Round, StartGroupInput } from '../models/round.model';

export interface RoundRepository {
  startGroup(groupId: number, input: StartGroupInput): Promise<readonly Round[]>;
  listRounds(groupId: number): Promise<readonly Round[]>;
  getCurrentRound(groupId: number): Promise<Round>;
}
