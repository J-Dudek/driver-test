import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import questions from '../../../../../assets/data/questions.json';
import {QuestionGroup} from '../../../../core/models/question-group.model';

/**
 * Les 100 fiches, questions et réponses, sur une seule page. Les données sont importées (et non
 * chargées par HTTP) pour que le pré-rendu écrive tout le texte dans le HTML lu par les moteurs.
 */
@Component({
    selector: 'app-sheets',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterLink],
    templateUrl: './sheets.html',
    styleUrl: './sheets.scss'
})
export class Sheets {
    readonly groups: readonly QuestionGroup[] = questions;
}
